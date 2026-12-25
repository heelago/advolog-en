#!/usr/bin/env python3
"""Generate Advolog's web layouts, the fallback bundle, and the download zips.

Plain Python, no dependencies. From the repo root:

    python3 tools/build.py

Generated paths are overwritten. Do not edit them by hand.
"""

from __future__ import annotations

import datetime
import hashlib
import json
import re
import shutil
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import country_us  # noqa: E402
import setup_flow  # noqa: E402
from edition import RELEASE_REF, REPO_SLUG  # noqa: E402

PKG = ROOT / "package"
DOCS = ROOT / "docs"
WEB = PKG / "web"
DOWNLOAD = DOCS / "download"

SKILL_ORDER = [
    "onboarding",
    "capture",
    "log",
    "summary",
    "questions",
    "prep",
    "debrief",
    "research",
    "paperwork",
    "bridge",
    "regimen-chart",
    "continuity",
]

GROUPS = [
    (
        "modules-1-start.md",
        "Getting started, or when it is too much",
        ["onboarding", "capture", "continuity"],
    ),
    (
        "modules-2-record.md",
        "Keeping the record alive",
        ["log", "summary", "regimen-chart"],
    ),
    (
        "modules-3-visit.md",
        "Around a visit",
        ["questions", "prep", "debrief"],
    ),
    (
        "modules-4-deeper.md",
        "A letter, a deeper look, a new clinician",
        ["research", "paperwork", "bridge"],
    ),
]

REFERENCES = [
    "records.md",
    "voice-canon.md",
    "report-templates.md",
    "us-system.md",
]

PROMPTS = [
    "sweep.md",
    "freshness.md",
    "capabilities.md",
    "wrapup.md",
    "weekly-log.md",
    "gallery.md",
]

# Inserted between <!-- facts:NAME --> and <!-- /facts:NAME -->.
# No model names.
FACT_BLOCKS = {
    "matrix": (
        "The platform facts were checked against the help pages on Nov 11, 2026, and are in "
        "`platform-facts.md`. Model names appear only there. If your screen looks different, "
        "your screen decides."
    ),
    "effort": (
        "The ordinary default is enough for all of this work, where the plan offers it. "
        "Do not raise effort only because this is visit prep. "
        "The stronger model is offered once, for a hard decision, conflicting information, "
        "or complex bureaucracy, and the assistant does not switch it itself. "
        "If your screen looks different, your screen decides."
    ),
    "models-en": (
        "The recommended default, where the plan offers it: Opus 5.6 at medium effort, "
        "on a paid plan. On Free, use the default. Fable is an optional step on a paid plan, not on Free, "
        "and only for a hard decision, conflicting information, or complex bureaucracy. "
        "The assistant offers it once and does not switch it itself. "
        "In Claude, open the model picker and choose Fable. "
        "The default was checked on Dec 24, 2026, and Fable's plans on Nov 11, 2026. Your screen decides."
    ),
    "uploads-claude": (
        "Checked Nov 11, 2026: an exportable document exists on every plan, including Free, "
        "and is on by default. On Free, sharing is by link, not by invitation. "
        "The document stays private until shared. For the doctor, export a file. "
        "The checklist comes before sharing. "
        "If this chat has no such document, the page is one complete file."
    ),
    "memory-claude": (
        "The switch: Settings, then Your Claude (Memory on the older screen). "
        "Health topics are not saved by default. Leave Include sensitive topics in memory off. "
        "In a project, Use account memory may be on. "
        "For a medical record, consider turning it off. Your screen decides."
    ),
    "memory-chatgpt": (
        "Prefer project-only memory, so the medical project neither draws from nor feeds "
        "general memory. In the project: Project actions, Project settings, under Memory. "
        "Checked Nov 26, 2026. It may take a few hours. Or turn memory off. Your screen decides."
    ),
}


def _country_html(name: str, text: str) -> str:
    """The country lines are plain text, and the pages are HTML. In the two crisis
    lines every number is a phone link, so a tap on a phone offers the call."""
    text = text.replace("&", "&amp;")
    if name in ("us-crisis", "us-footer"):
        for number in (country_us.POISON_HELP, country_us.EMERGENCY, country_us.LIFELINE):
            text = re.sub(
                rf"(?<![\w-]){number}(?![\w-])",
                f'<a href="tel:{number}">{number}</a>',
                text,
            )
    if name == "us-records":
        text = re.sub(r"^(Up to \d+ days\.)", r"<strong>\1</strong>", text)
    return text


def _word_date(iso: str) -> str:
    day = datetime.date.fromisoformat(iso)
    return f"{day:%b} {day.day}, {day.year}"


def _us_checked() -> str:
    """The About line. Its dates come from us-system.md, and a script on the page
    changes the second sentence once the due date has passed."""
    guide = (PKG / "references" / "us-system.md").read_text(encoding="utf-8")
    read_on = re.search(r"\*\*Read date:\*\*.*?(\d{4}-\d{2}-\d{2})", guide)
    due = re.search(r"Next full check due:(?:\*\*)? (\d{4}-\d{2}-\d{2})", guide)
    if not read_on or not due:
        raise SystemExit("us-system.md needs a read date and a next check date")
    due_text = _word_date(due.group(1))
    return (
        f"US facts last checked on {_word_date(read_on.group(1))}. "
        f'<span data-due="{due.group(1)}" data-due-text="{due_text}">Next check due {due_text}.</span>'
    )


FACT_BLOCKS.update({name: _country_html(name, text) for name, text in country_us.REGIONS.items()})
FACT_BLOCKS["us-checked"] = _us_checked()
FACT_BLOCKS["edition-version"] = f"Version {RELEASE_REF.lstrip('v')}"

GENERATED_BANNER = (
    "<!-- GENERATED by tools/build.py. Do not edit by hand. Source: package/core.md, "
    "package/skills/, package/references/, package/prompts/. -->\n"
)


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def write(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def skill_text(name: str) -> str:
    return read(PKG / "skills" / name / "SKILL.md").rstrip() + "\n"


def reference_text(name: str) -> str:
    return read(PKG / "references" / name).rstrip() + "\n"


def prompt_text(name: str) -> str:
    return read(PKG / "prompts" / name).rstrip() + "\n"


def fence(title: str, body: str) -> str:
    return f"\n\n# {title}\n\n{body}"


def modules_document(title: str, names: list[str], include_references: bool) -> str:
    parts = [
        GENERATED_BANNER,
        f"# {title}\n",
        version_line(),
        "Read the project instructions (the Advolog constitution) first. "
        "They win on any conflict with this file. Act as Advolog only when those "
        "instructions are present. If a section you need is not in this file, "
        "read it from another Advolog file in the project before you write.\n",
    ]
    for name in names:
        parts.append(fence(f"Skill: {name}", skill_text(name)))
    if include_references:
        for name in REFERENCES:
            parts.append(fence(f"Reference: {name}", reference_text(name)))
    return "".join(parts).rstrip() + "\n"


def bundle_document() -> str:
    parts = [
        GENERATED_BANNER,
        "# Advolog, single-file fallback\n",
        version_line(),
        "Use this file only when the project cannot hold the instructions field "
        "plus the separate module files. The constitution is the first section "
        "and wins on any conflict. Prefer the instructions-field layout when the "
        "field accepts it.\n",
        fence("Constitution", read(PKG / "core.md").rstrip() + "\n"),
    ]
    for name in SKILL_ORDER:
        parts.append(fence(f"Skill: {name}", skill_text(name)))
    for name in REFERENCES:
        parts.append(fence(f"Reference: {name}", reference_text(name)))
    for name in PROMPTS:
        parts.append(fence(f"Prompt: {name}", prompt_text(name)))
    return "".join(parts).rstrip() + "\n"


def instructions_document() -> str:
    # Exact copy of the constitution. A generated banner would push the paste
    # over Heela's 7,000-character Instructions cap. Live test T1 still confirms
    # the field holds it. OpenAI publishes no official limit.
    return read(PKG / "core.md")


# A chat read of the previous single file was 34,763 tokens at 309,192 bytes.
# Parts stay well under 20 KB and under 6,000 tokens. English runs near four
# characters a token.
PART_MAX_BYTES = 16_000
PART_MAX_TOKENS = 5_000
SETUP_TEMPLATES = {"prompts/setup-launcher.md", "prompts/setup-from-repo.md", "prompts/setup-agent.md"}
SKIP_PART_DIRS = {"web"}
SKIP_PART_NAMES = {"advolog-chatgpt-bundle.md"}


def estimate_tokens(text: str) -> int:
    """Estimate at four characters a token, the usual rate for English."""
    return (len(text) + 3) // 4


# Core parts are read fully before the first answer. Later parts open
# only when their topic comes up. About four core parts at most.
PART_GROUPS = [
    {
        "core": True,
        "en": "Read this part fully at the start. It holds the constitution, the limits, and the voice.",
        "files": ["core.md", "references/voice-canon.md"],
    },
    {
        "core": True,
        "en": "Read this part fully at the start. It holds the shape of the record and the first conversation.",
        "files": ["references/records.md", "skills/onboarding/SKILL.md"],
    },
    {
        "core": False,
        "en": "Open this part when writing down what is happening, or when coming back after a gap.",
        "files": [
            "skills/log/SKILL.md",
            "skills/capture/SKILL.md",
            "skills/continuity/SKILL.md",
        ],
    },
    {
        "core": False,
        "en": "Open this part for possible explanations of symptoms or for help before or after a visit.",
        "files": [
            "skills/prep/SKILL.md",
            "skills/questions/SKILL.md",
            "skills/debrief/SKILL.md",
            "skills/summary/SKILL.md",
        ],
    },
    {
        "core": False,
        "en": "Open this part when laying out the medication list.",
        "files": ["skills/regimen-chart/SKILL.md"],
    },
    {
        "core": False,
        "en": "Open this part when writing a letter, or when explaining a document.",
        "files": ["skills/bridge/SKILL.md", "skills/paperwork/SKILL.md"],
    },
    {
        "core": False,
        "en": "Open this part when asking for a public source, about a new medicine, or to check a combination of medicines.",
        "files": ["skills/research/SKILL.md"],
    },
    {
        "core": False,
        "en": "Open this part when preparing a page for the doctor, or when asking about insurance or a right.",
        "files": ["references/report-templates.md", "references/us-system.md"],
    },
    {
        "core": False,
        "en": "Open this part when asking for a summary, a sweep, or a close.",
        "files": [
            "prompts/weekly-log.md",
            "prompts/sweep.md",
            "prompts/wrapup.md",
            "prompts/freshness.md",
            "prompts/gallery.md",
            "prompts/capabilities.md",
        ],
    },
    {
        "core": False,
        "en": "Open this part when the setup wording itself is needed.",
        "files": ["web/setup-from-repo.md"],
    },
    {
        "core": False,
        "en": "Open this part when using the dashboard.",
        "files": ["dashboard.html"],
    },
    {
        "core": False,
        "en": "Open this part when setting up a project or checking a screen.",
        "files": [
            "setup/setup-claude.md",
            "setup/setup-chatgpt.md",
            "setup/setup-grok.md",
            "setup/agents.md",
            "setup/dashboard-guide.md",
            "setup/support-matrix.md",
            "setup/platform-facts.md",
            "setup/.gitkeep",
        ],
    },
    {
        "core": False,
        "en": "Open this part when starting without the long setup text.",
        "files": ["starter/starter-prompt.md"],
    },
    {
        "core": False,
        "en": "Open this part when the package is a folder on a computer.",
        "files": ["README.md", "LICENSE", "CLAUDE.md", "AGENTS.md"],
    },
]


def package_text_files() -> dict[str, str]:
    """Offer the resolved setup once, without the two build templates."""
    found = {"web/setup-from-repo.md": setup_prompt_document()}
    for path in sorted(PKG.rglob("*")):
        if not path.is_file():
            continue
        if path.name == ".DS_Store" or "__pycache__" in path.parts:
            continue
        if path.suffix.lower() in {".zip", ".png", ".jpg", ".jpeg", ".gif", ".webp"}:
            continue
        rel = path.relative_to(PKG).as_posix()
        if rel in SETUP_TEMPLATES or rel.split("/", 1)[0] in SKIP_PART_DIRS:
            continue
        if path.name in SKIP_PART_NAMES:
            continue
        body = path.read_text(encoding="utf-8")
        if body and not body.endswith("\n"):
            body += "\n"
        found[rel] = body
    return found


def _file_block(label: str, body: str) -> str:
    return f"===== FILE {label} =====\n{body}===== END {label} =====\n"


def _split_body(rel: str, body: str, budget_bytes: int, budget_tokens: int) -> list[tuple[str, str]]:
    """Whole file when it fits. Otherwise line groups, each under the budget."""
    whole = _file_block(rel, body)
    if len(whole.encode("utf-8")) <= budget_bytes and estimate_tokens(whole) <= budget_tokens:
        return [(rel, whole)]
    lines = body.splitlines(keepends=True)
    # Two passes: count how many pieces, then label them.
    rough: list[list[str]] = []
    current: list[str] = []
    current_bytes = 0
    current_tokens = 0
    overhead = 80 + len(rel)
    for line in lines:
        line_bytes = len(line.encode("utf-8"))
        line_tokens = estimate_tokens(line)
        if current and (
            current_bytes + line_bytes + overhead > budget_bytes
            or current_tokens + line_tokens + 20 > budget_tokens
        ):
            rough.append(current)
            current = []
            current_bytes = 0
            current_tokens = 0
        current.append(line)
        current_bytes += line_bytes
        current_tokens += line_tokens
    if current:
        rough.append(current)
    total = len(rough)
    pieces = []
    for i, chunk in enumerate(rough, start=1):
        label = f"{rel} ({i}/{total})"
        pieces.append((label, _file_block(label, "".join(chunk))))
    return pieces


def _render_part(number: int, total: int, blocks: list[tuple[str, str]], en: str) -> str:
    names = ", ".join(label for label, _ in blocks)
    header = (
        f"Part {number} of {total}. {en}\n"
        f"Files in this part: {names}\n\n"
    )
    body = "\n".join(text for _, text in blocks)
    if number < total:
        end = (
            f"\n===== END PART {number:02d} =====\n"
            f"Next part: advolog-part-{number + 1:02d}.md\n"
        )
    else:
        end = (
            f"\n===== END PART {number:02d} =====\n"
            "This is the last part. No part follows it.\n"
        )
    return header + body + end


def package_parts() -> list[dict]:
    """Numbered plain-text parts. Core files are first. Each stays under the caps."""
    bodies = package_text_files()
    listed = []
    for group in PART_GROUPS:
        listed.extend(group["files"])
    missing = sorted(set(bodies) - set(listed))
    extra = sorted(set(listed) - set(bodies))
    if missing or extra or len(listed) != len(set(listed)):
        raise SystemExit(f"part groups do not match the package: missing {missing}, extra {extra}")
    reserve = 700
    budget_bytes = PART_MAX_BYTES - reserve
    budget_tokens = PART_MAX_TOKENS - 100
    packed: list[dict] = []
    for group in PART_GROUPS:
        pieces: list[tuple[str, str]] = []
        for rel in group["files"]:
            pieces.extend(_split_body("package/" + rel, bodies[rel], budget_bytes, budget_tokens))
        bins: list[list[tuple[str, str]]] = []
        current: list[tuple[str, str]] = []
        current_bytes = 0
        current_tokens = 0
        for label, text in pieces:
            text_bytes = len(text.encode("utf-8"))
            text_tokens = estimate_tokens(text)
            if current and (
                current_bytes + text_bytes + reserve > PART_MAX_BYTES
                or current_tokens + text_tokens + 100 > PART_MAX_TOKENS
            ):
                bins.append(current)
                current = []
                current_bytes = 0
                current_tokens = 0
            current.append((label, text))
            current_bytes += text_bytes
            current_tokens += text_tokens
        if current:
            bins.append(current)
        first = len(packed) + 1
        for index, blocks in enumerate(bins):
            number = len(packed) + 1
            if index == 0:
                en = group["en"]
            else:
                prev = number - 1
                en = f"{group['en']} This part continues part {prev}."
                if len(bins) == 2:
                    en += " Read the two parts as one file."
                else:
                    en += f" Read from part {first} through this part as one file."
            packed.append({"core": group["core"], "en": en, "blocks": blocks})
    core_count = sum(1 for part in packed if part["core"])
    if core_count > 4:
        raise SystemExit(f"core parts are {core_count}; keep them to 4")
    total = len(packed)
    rendered = []
    for i, part in enumerate(packed, start=1):
        text = _render_part(i, total, part["blocks"], part["en"])
        if len(text.encode("utf-8")) > 20_000 or estimate_tokens(text) > 6_000:
            raise SystemExit(
                f"advolog-part-{i:02d}.md is {len(text.encode('utf-8'))} bytes "
                f"and about {estimate_tokens(text)} tokens"
            )
        rendered.append({
            "rel": f"docs/parts/advolog-part-{i:02d}.md",
            "name": f"advolog-part-{i:02d}.md",
            "text": text,
            "core": part["core"],
            "en": part["en"],
        })
    return rendered


def all_package_paths() -> list[str]:
    paths = []
    for path in sorted(PKG.rglob("*")):
        if not path.is_file():
            continue
        if path.name == ".DS_Store" or "__pycache__" in path.parts:
            continue
        if path.suffix.lower() in {".zip", ".png", ".jpg", ".jpeg", ".gif", ".webp"}:
            continue
        rel = path.relative_to(PKG).as_posix()
        if rel not in SETUP_TEMPLATES:
            paths.append("package/" + rel)
    return paths


def package_index_document(parts: list[dict]) -> str:
    """Core parts first, then the rest, then per-file links. The part list stays short."""
    total = len(parts)
    lines = [
        f"# Package files · {RELEASE_REF}",
        "",
        "At the start of the chat, read only the core parts in full. Open another part when its topic comes up. A part that was only opened has not been read. Read it to the end before you answer on its topic. Every part ends with the line ===== END PART NN =====. If the end marker is missing, the read is partial. Even when it is there, check that the text runs on without gaps and check the content of the section itself. If something is missing, say what is missing and ask for the file.",
        "The parts are in the same folder as this page.",
        "",
        "These are the core parts. Read them in full at the start of the chat.",
        "",
    ]
    rest_at = None
    for i, part in enumerate(parts, start=1):
        if not part["core"] and rest_at is None:
            lines.extend(["", "These are the other parts. Open each one when its topic comes up.", ""])
            rest_at = len(lines)
        lines.append(f"{i}. [Part {i} of {total}]({part['name']}). {part['en']}")
    intro_lines = len(lines)
    if intro_lines > 60:
        raise SystemExit(f"package index part list is {intro_lines} lines; keep it under 60")
    lines.extend([
        "",
        "These are the same files, one by one, in this version.",
        "",
    ])
    raw = f"https://raw.githubusercontent.com/{REPO_SLUG}/{RELEASE_REF}/"
    for rel in all_package_paths():
        lines.append(rel)
        lines.append(raw + rel)
        lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def planned_outputs() -> dict[str, str]:
    """Relative path (from repo root, posix) -> file text."""
    out: dict[str, str] = {}
    parts = package_parts()
    for part in parts:
        out[part["rel"]] = part["text"]
    out["docs/parts/package-files.md"] = package_index_document(parts)
    out["docs/version.json"] = version_document()
    out["package/web/instructions.md"] = instructions_document()
    out["package/web/setup-from-repo.md"] = setup_prompt_document()
    out["tests/setup-prompt-draft.md"] = draft_prompt_document()
    out["package/web/advolog-modules.md"] = modules_document(
        "Advolog modules", SKILL_ORDER, include_references=True
    )
    for filename, title, names in GROUPS:
        out[f"package/web/{filename}"] = modules_document(
            title, names, include_references=True
        )
    bundle = bundle_document()
    out["package/advolog-chatgpt-bundle.md"] = bundle
    for rel, text in list(out.items()):
        name = Path(rel).name
        if rel.startswith("package/web/") or rel.endswith("advolog-chatgpt-bundle.md"):
            out[f"docs/download/{name}"] = text
            out[f"docs/download/{RELEASE_REF}/{name}"] = text
    return out


def apply_fact_blocks(text: str) -> str:
    for name, body in FACT_BLOCKS.items():
        start = f"<!-- facts:{name} -->"
        end = f"<!-- /facts:{name} -->"
        if start not in text or end not in text:
            continue
        pre, rest = text.split(start, 1)
        _, post = rest.split(end, 1)
        text = pre + start + "\n" + body + "\n" + end + post
    return text


# The public version file, docs/version.json. An installed copy may read it to
# learn that a newer version exists. It holds no address to open and no
# instruction, and reading it sends nothing about the person.
# A release that fixes something in the safety walls adds a row to SAFETY_FIXES:
# {"version": "1.0.1", "text": "..."}. Rows are never removed.
SAFETY_FIXES: list[dict[str, str]] = []
WHATS_NEW = "Removed the unconfirmed dashboard saving line, and pointed the setup and download links at v1.0.1."


def version_document() -> str:
    return json.dumps(
        {"latest": RELEASE_REF.lstrip("v"), "whats_new": WHATS_NEW, "safety_fixes": SAFETY_FIXES},
        ensure_ascii=False,
        indent=2,
    ) + "\n"


def version_line() -> str:
    return f"Advolog version: {RELEASE_REF.lstrip('v')}\n\n"
RELEASE_PLACEHOLDER = "{{ADVOLOG_RELEASE_REF}}"

# The numbered part that holds the Questions skill. The setup prompt links to it
# directly, and check.py fails if the skill moves to another part.
QUESTIONS_PART = "05"
QUESTIONS_PLACEHOLDER = "{{QUESTIONS_PART}}"

# Test draft only (tests/setup-prompt-draft.md). The content commit the draft
# points at. A pin commit changes only this line and the regenerated draft,
# and never points at itself.
# A candidate without a content commit has no runnable remote test prompt.
DRAFT_PIN: str | None = None


def resolve_release(text: str, ref: str = RELEASE_REF, version: str | None = None) -> str:
    if version is not None:
        text = text.replace(f"version {RELEASE_PLACEHOLDER}", f"version {version}")
    text = text.replace(QUESTIONS_PLACEHOLDER, QUESTIONS_PART)
    return text.replace(RELEASE_PLACEHOLDER, ref)


SWITCH_LINE = re.compile(r"^\{\{([#^/])([a-z][a-z-]*)\}\}$")
SWITCH_INLINE = re.compile(r"\{\{([#^])([a-z][a-z-]*)\}\}(.*?)\{\{/\2\}\}")


def apply_switches(text: str, flags: dict[str, bool] | None = None) -> str:
    """Resolve {{#name}}...{{/name}} (kept when on) and {{^name}}...{{/name}} (kept when off).

    A marker alone on its line opens or closes a block of lines. A marker inside a
    line covers text up to its closing marker on the same line.
    """
    flags = setup_flow.switches() if flags is None else flags
    kept: list[str] = []
    stack: list[tuple[str, bool]] = []
    for line in text.split("\n"):
        m = SWITCH_LINE.match(line.strip())
        if m:
            kind, name = m.groups()
            if name not in flags:
                raise SystemExit(f"unknown switch in setup prompt: {name}")
            if kind == "/":
                if not stack or stack[-1][0] != name:
                    raise SystemExit(f"switch {name} closed without opening")
                stack.pop()
            else:
                stack.append((name, flags[name] if kind == "#" else not flags[name]))
            continue
        if all(keep for _, keep in stack):
            kept.append(line)
    if stack:
        raise SystemExit(f"switch {stack[-1][0]} is never closed")

    def inline(m: re.Match) -> str:
        kind, name, body = m.groups()
        if name not in flags:
            raise SystemExit(f"unknown switch in setup prompt: {name}")
        on = flags[name] if kind == "#" else not flags[name]
        return body if on else ""

    out = SWITCH_INLINE.sub(inline, "\n".join(kept))
    if re.search(r"\{\{[#^/]", out):
        raise SystemExit("unbalanced switch marker in setup prompt")
    return out


def setup_prompt_blocks(
    ref: str = RELEASE_REF,
    version: str | None = None,
    flags: dict[str, bool] | None = None,
) -> str:
    text = read(PKG / "prompts" / "setup-from-repo.md")
    return resolve_release(apply_switches(fenced_block(text, 0), flags), ref, version)


def setup_prompt_document() -> str:
    en = setup_prompt_blocks()
    return (
        "Resolved release ref: "
        + RELEASE_REF
        + ". Generated from package/prompts/setup-from-repo.md.\n\n"
        + "# English\n\n```\n"
        + en
        + "\n```\n"
    )


def switch_summary() -> str:
    state = {True: "on", False: "off"}
    return (
        f"express lane {state[setup_flow.EXPRESS_LANE]}, "
        f"privacy menu {state[setup_flow.PRIVACY_MENU]}"
    )


def draft_prompt_document() -> str:
    if DRAFT_PIN is None:
        return (
            "# Test only\n\n"
            "No test prompt is pinned yet. Set DRAFT_PIN to the reviewed content "
            "commit in tools/build.py and rebuild before a remote test.\n"
        )
    en = setup_prompt_blocks(ref=DRAFT_PIN, version=DRAFT_PIN[:7])
    return (
        "<!-- GENERATED by tools/build.py from package/prompts/setup-from-repo.md. "
        "Do not edit by hand. The pin is DRAFT_PIN in tools/build.py. -->\n"
        "# Test only\n\n"
        "Test only. This is not the release instruction. It points at one content commit, "
        "not at `main` and not at a tag. After release, use the button on the site.\n\n"
        f"Pinned commit: {DRAFT_PIN}\n"
        f"Switches: {switch_summary()}.\n\n"
        "```\nTest only. "
        + en
        + "\n```\n"
    )


def launcher_blocks(ref: str = RELEASE_REF) -> str:
    text = read(PKG / "prompts" / "setup-launcher.md")
    return resolve_release(fenced_block(text, 0), ref)


def agent_blocks(ref: str = RELEASE_REF) -> str:
    text = read(PKG / "prompts" / "setup-agent.md")
    return resolve_release(fenced_block(text, 0), ref)


def fenced_block(markdown: str, which: int) -> str:
    """Return the Nth fenced code block (0-based), without the fences."""
    parts = markdown.split("```")
    # parts[1], parts[3], ... are code
    codes = [parts[i] for i in range(1, len(parts), 2)]
    if which >= len(codes):
        raise SystemExit(f"starter prompt is missing fenced block {which}")
    code = codes[which]
    if code.startswith("\n"):
        code = code[1:]
    return code.rstrip("\n")


def html_escape(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
    )


def apply_embeds(text: str) -> str:
    starter = read(PKG / "starter" / "starter-prompt.md")
    setup_en = setup_prompt_blocks()
    launch_en = launcher_blocks()
    agent_en = agent_blocks()
    en = html_escape(fenced_block(starter, 0))
    core = html_escape(read(PKG / "core.md").rstrip() + "\n")
    replacements = {
        "starter-en": en,
        "setup-en": html_escape(setup_en),
        "launcher-en": html_escape(launch_en),
        "agent-en": html_escape(agent_en),
        "instructions": core,
    }
    for name, body in replacements.items():
        start = f"<!-- embed:{name} -->"
        end = f"<!-- /embed:{name} -->"
        if start not in text or end not in text:
            continue
        pre, rest = text.split(start, 1)
        _, post = rest.split(end, 1)
        text = pre + start + "\n" + body + "\n" + end + post
    return text


def apply_switch_blocks(text: str) -> str:
    """Rewrite every <!-- switch:NAME --> region from tools/setup_flow.py."""
    for name, body in setup_flow.blocks(ROOT).items():
        start = f"<!-- switch:{name} -->"
        end = f"<!-- /switch:{name} -->"
        pattern = re.compile(re.escape(start) + ".*?" + re.escape(end), re.DOTALL)
        text = pattern.sub(lambda _m, b=body: start + b + end, text)
    return text


def marked_files() -> list[Path]:
    return (
        list((PKG / "setup").glob("*.md"))
        + list(DOCS.glob("*.html"))
        + [
            ROOT / "README.md",
            PKG / "README.md",
            PKG / "CLAUDE.md",
            PKG / "AGENTS.md",
        ]
    )


def refresh_text(text: str) -> str:
    # Serve same-origin downloads from a version-specific path, including offline setup.
    text = re.sub(
        r'href="download/(?:v[0-9.]+/)?([^"/]+)"',
        lambda m: f'href="download/{RELEASE_REF}/{m.group(1)}"',
        text,
    )
    return apply_embeds(apply_fact_blocks(apply_switch_blocks(text)))


def refresh_marked_files() -> list[Path]:
    touched = []
    for path in marked_files():
        original = read(path)
        updated = refresh_text(original)
        if updated != original:
            write(path, updated)
            touched.append(path)
    return touched


def router_skill() -> str:
    lines = [
        "---",
        "name: advolog",
        "description: Use when the user is working on their Advolog health record (symptoms, a visit, a letter, medications, or a page for a doctor) and the Advolog core is already loaded in the project instructions or the folder. Do not use for an unrelated chat. If the core is not present, do nothing special.",
        "---",
        "",
        "# Advolog",
        "",
        "The constitution is not inside this skill. It must already be loaded",
        "(project instructions, or `core.md` beside `CLAUDE.md`). If you cannot",
        "find it, stop and say the instructions are missing. Do not improvise the walls.",
        "",
        "Read the reference that fits the moment:",
        "",
    ]
    for name in SKILL_ORDER:
        lines.append(f"- `references/{name}.md`")
    lines += [
        "",
        "Shared references, read before you write:",
        "",
        "- `references/records.md`",
        "- `references/report-templates.md`",
        "- `references/voice-canon.md`",
        "- `references/us-system.md`",
        "",
        "The constitution wins on any conflict. Offer by what it does for the person,",
        "never by an internal name. You draft. The person sends.",
        "",
    ]
    return "\n".join(lines)


def zip_dir(destination: Path, members: list[tuple[str, bytes]]) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    if destination.exists():
        destination.unlink()
    with zipfile.ZipFile(destination, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for arcname, data in members:
            info = zipfile.ZipInfo(arcname)
            info.date_time = (2026, 11, 11, 0, 0, 0)
            info.compress_type = zipfile.ZIP_DEFLATED
            # Stable external attributes, so a rebuild is byte-stable.
            info.external_attr = 0o644 << 16
            zf.writestr(info, data)


def package_zip_members() -> list[tuple[str, bytes]]:
    members = []
    for path in sorted(PKG.rglob("*")):
        if not path.is_file():
            continue
        if path.name == ".DS_Store" or "__pycache__" in path.parts:
            continue
        rel = path.relative_to(PKG).as_posix()
        # The short launcher is only for a ?q= link, and the short agent prompt
        # is only for the site. Neither is part of the
        # package a person downloads.
        if rel in {"prompts/setup-launcher.md", "prompts/setup-agent.md"}:
            continue
        members.append((f"package/{rel}", path.read_bytes()))
    return members


def skill_zip_members() -> list[tuple[str, bytes]]:
    """Twelve skill folders, each with shared references copied in."""
    members = []
    ref_blobs = {
        name: reference_text(name).encode("utf-8") for name in REFERENCES
    }
    for skill in SKILL_ORDER:
        members.append(
            (f"{skill}/SKILL.md", skill_text(skill).encode("utf-8"))
        )
        for name, blob in ref_blobs.items():
            members.append((f"{skill}/references/{name}", blob))
    return members


def one_skill_zip_members() -> list[tuple[str, bytes]]:
    members = [("advolog/SKILL.md", router_skill().encode("utf-8"))]
    for name in SKILL_ORDER:
        members.append(
            (f"advolog/references/{name}.md", skill_text(name).encode("utf-8"))
        )
    for name in REFERENCES:
        members.append(
            (f"advolog/references/{name}", reference_text(name).encode("utf-8"))
        )
    return members


def write_outputs(outputs: dict[str, str]) -> None:
    for rel, text in outputs.items():
        write(ROOT / rel, text)


def build_zips() -> None:
    zip_dir(DOCS / "advolog.zip", package_zip_members())
    zip_dir(DOCS / "advolog-skills.zip", skill_zip_members())
    zip_dir(DOCS / "advolog-skill.zip", one_skill_zip_members())
    version_dir = DOWNLOAD / RELEASE_REF
    version_dir.mkdir(parents=True, exist_ok=True)
    for name in ("advolog.zip", "advolog-skill.zip", "advolog-skills.zip"):
        shutil.copyfile(DOCS / name, version_dir / name)


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def clear_stale_reads(keep: set[str]) -> None:
    for path in (DOCS / "parts").glob("advolog-part-*.md"):
        if f"docs/parts/{path.name}" not in keep:
            path.unlink()
    full = DOCS / "advolog-full.md"
    if full.exists():
        full.unlink()


def main() -> None:
    # The numbered parts must include the same setup text as the folder and ZIP.
    refresh_marked_files()
    outputs = planned_outputs()
    clear_stale_reads(set(outputs))
    write_outputs(outputs)
    for rel in sorted(outputs):
        if "/advolog-part-" not in rel:
            continue
        text = outputs[rel]
        print(
            f"{rel} {len(text.encode('utf-8'))} bytes, "
            f"about {estimate_tokens(text)} tokens"
        )
    build_zips()
    print(f"wrote {len(outputs)} files")
    print(f"zip package {sha256(DOCS / 'advolog.zip')[:12]}")
    print(f"zip skills  {sha256(DOCS / 'advolog-skills.zip')[:12]}")
    print(f"zip skill   {sha256(DOCS / 'advolog-skill.zip')[:12]}")


if __name__ == "__main__":
    main()
