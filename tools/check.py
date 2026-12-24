#!/usr/bin/env python3
"""Release checks for Advolog. Plain Python, no dependencies.

    python3 tools/check.py
    python3 tools/check.py --release

Fails on em dashes in patient-facing copy, a Hebrew letter in a file that is
not on the pending list, an address that is not the one in tools/edition.py,
a drifted fixed string, a changed wall in the core, a file that must stay identical to the Hebrew edition
and does not, a model name outside platform-facts.md, a dead internal link,
or a generated file that does not match tools/build.py. The Instructions
paste must stay within Heela's 7,000-character cap. A statistic on
docs/why.html must have a row in marketing/sources.md. Every page carries its
title, description and share tags, in English.

The setup prompt is checked in every switch state from tools/setup_flow.py:
the block, and the test draft, stays under 10,000 characters and keeps its
required lines. The Start-button launcher must fit a ?q= link. Switch regions
must match what the build writes. Recordings need both files and a date.
Agent setup text must keep the new-folder extraction rule.

--release also needs empty pending lists, no unfilled slot or variable mark
in docs/ or package/, a confirmed address and no handoff/ folder.
"""

from __future__ import annotations

import datetime
import hashlib
import itertools
import json
import re
import sys
import urllib.parse
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import build  # noqa: E402
import country_us  # noqa: E402
import edition  # noqa: E402
import set_address  # noqa: E402
import setup_flow  # noqa: E402

EM = "\u2014"
MODEL_RE = re.compile(
    r"GPT-\d|gpt-\d|\bSonnet\b|\bOpus\b|\bFable\b|\bHaiku\b|\bMythos\b|"
    r"\bLuna\b|\bAstra\b|claude-(?:opus|sonnet|fable|haiku)",
    re.IGNORECASE,
)

HEBREW_RE = re.compile("[\u0590-\u05ff]")

# Files that still hold Hebrew until their own stage rewrites them. The stage
# removes its files from this list. A name that ends with / covers a folder.
HEBREW_PENDING = [
]

# The one place Hebrew stays: the headings the dashboard still reads in an older
# record. The block counts as exempt only while it equals the dashboard's own.
ALIASES_RE = re.compile(r"/\* HEBREW-ALIASES-START \*/.*?/\* HEBREW-ALIASES-END \*/", re.DOTALL)

# Files that still give Israeli urgent numbers, or give the US ones outside the
# shared regions, until their own stage rewrites them. The stage removes its
# files from this list.
COUNTRY_PENDING: list[str] = []

# Whole files that stay byte for byte as they are in the Hebrew edition, at the
# tag in tools/edition.py. SHA-256 of each.
UPSTREAM_IDENTICAL = {
    "package/skills/debrief/SKILL.md": "a6477337acc3d18dabd432b6f04609e40a95170dd01d382b42c4ae18515e52cb",
    "package/skills/summary/SKILL.md": "aad7551d9ee15f5bc0b3c4d682e56d1894c4e3e3e5eaffa80f8bfce51d353ca3",
    "package/prompts/sweep.md": "a1eb22dcdf58a5f27a1d33187b29ef8b21f6c484dca002331891dc6d0999bafb",
    "package/prompts/freshness.md": "00253c9ccf49646276bcaf6a92773797d2fbd06aaba82cbc8540f4017b2f6301",
    "package/prompts/wrapup.md": "91b008112a65a8ed4ebac20036ae758facc87cefa35509ff82e07605030bc991",
    "package/prompts/weekly-log.md": "28e3d73323bc9ad6d9cff3a0f26cfc317499f28cb833543b434e27fae02e96ac",
    "LICENSE": "2791a20908cc5104ca3c500352a50fb98cdad17f3007ad90838063e03ef10005",
    "package/LICENSE": "2791a20908cc5104ca3c500352a50fb98cdad17f3007ad90838063e03ef10005",
}

# Section 10 of the core without the wall 6 line, as in the Hebrew edition at the
# tag in tools/edition.py. Change it only together with UPSTREAM.md.
WALLS_UPSTREAM = "487edc7d1f029d42e895ceab225f2df6ec4b5da9946b0d1abcc56b1df2d0eaaa"

FRAMING_LINE = (
    "This document is meant to support a conversation with the care team, "
    "not to replace it and not to prompt any action by itself."
)
DASHBOARD_FIRST_LINE = "\u25c7 Update from the chat \u00b7 YYYY-MM-DD"
DASHBOARD_TARGETS = " \u00b7 ".join(
    f"`{name}`" for name in
    ("Symptoms", "Timeline", "Medications", "Questions", "Inbox", "Profile", "Findings")
)
RECORD_TITLES = (
    "My profile",
    "Medications",
    "Timeline",
    "Symptom log",
    "Open questions",
    "What professionals said",
    "Inbox",
)

# report-templates.md
FIXED_STRINGS = [
    "Official sources",
    "Scientific publications",
    "Patient reports",
    FRAMING_LINE,
    "The source exists and said this as of [date]. That is not a statement that it is medically correct.",
    "Nothing is lost, because your records are in your files and not in the chat.",
    DASHBOARD_FIRST_LINE,
    DASHBOARD_TARGETS,
    "Allergies:",
    "Last updated: YYYY-MM-DD",
    "# Handoff note \u00b7 YYYY-MM-DD",
    *(f"`# {title}`" for title in RECORD_TITLES),
]

CORE_FIXED_STRINGS = [
    "Official sources \u00b7 Scientific publications \u00b7 Patient reports",
    FRAMING_LINE,
    DASHBOARD_FIRST_LINE,
    "The record isn't attached.",
]

RECORD_FIXED_STRINGS = [
    DASHBOARD_TARGETS,
    "Last updated: YYYY-MM-DD",
    "`Allergies: not recorded`",
    "`Allergies: none known (reported YYYY-MM-DD)`",
    "`Allergies (previous):`",
    "`mild` / `moderate` / `severe`",
]

# Patient-facing surfaces, and the files a visitor to the repository meets.
SCAN_DIRS = [
    ROOT / "package" / "skills",
    ROOT / "package" / "references",
    ROOT / "package" / "prompts",
    ROOT / "package" / "starter",
    ROOT / "package" / "setup",
    ROOT / "package" / "web",
    ROOT / "docs" / "download",
    ROOT / "marketing",
    ROOT / ".github",
]
SCAN_FILES = [
    ROOT / "package" / "core.md",
    ROOT / "package" / "README.md",
    ROOT / "package" / "CLAUDE.md",
    ROOT / "package" / "AGENTS.md",
    ROOT / "package" / "advolog-chatgpt-bundle.md",
    ROOT / "package" / "dashboard.html",
    *sorted(ROOT.glob("*.md")),
]
SCAN_DOCS_HTML = list((ROOT / "docs").glob("*.html"))


def strip_html_comments(text: str) -> str:
    return re.sub(r"<!--.*?-->", "", text, flags=re.DOTALL)


def strip_fact_regions(text: str) -> str:
    return re.sub(
        r"<!-- facts:.*?-->.*?<!-- /facts:.*?-->",
        "",
        text,
        flags=re.DOTALL,
    )


def iter_scan_files() -> list[Path]:
    found: list[Path] = []
    for path in SCAN_FILES:
        if path.exists():
            found.append(path)
    for folder in SCAN_DIRS:
        if not folder.exists():
            continue
        for path in folder.rglob("*"):
            if path.is_file() and path.suffix in {".md", ".html", ".txt", ".yml"}:
                found.append(path)
    for path in SCAN_DOCS_HTML:
        found.append(path)
    # unique, stable
    uniq = []
    seen = set()
    for path in found:
        if path in seen:
            continue
        seen.add(path)
        uniq.append(path)
    return uniq


def check_emdashes(errors: list[str]) -> None:
    for path in iter_scan_files():
        # platform-facts is internal bookkeeping, still patient-adjacent.
        # Em dashes are not allowed there either.
        text = path.read_text(encoding="utf-8")
        visible = strip_html_comments(text)
        for n, line in enumerate(visible.splitlines(), 1):
            if "emdash-keep" in line:
                continue
            if EM in line:
                rel = path.relative_to(ROOT)
                errors.append(f"em dash in {rel}:{n}")


def check_grok_files(errors: list[str]) -> None:
    for path in ROOT.rglob("*"):
        if path.suffix.lower() not in {".md", ".html", ".txt", ".js", ".json", ".yaml", ".yml"}:
            continue
        if ".git" in path.parts or not path.is_file():
            continue
        if "grokbot://app/v1/bot-template" in path.read_text(encoding="utf-8").lower():
            errors.append(f"undocumented Grok template link in {path.relative_to(ROOT)}")


def is_pending(rel: str) -> bool:
    return any(rel == row or (row.endswith("/") and rel.startswith(row)) for row in HEBREW_PENDING)


def _edition_files() -> list[Path]:
    """Text files of this edition: package, docs, tools, .github and the root."""
    return [
        path for path in set_address.address_files()
        if path.relative_to(ROOT).parts[0] != "marketing"
    ] + [ROOT / "tools" / "edition.py"]


def check_no_hebrew(errors: list[str]) -> None:
    """One language. A pending file prints a line and does not fail."""
    generated = set(build.planned_outputs())
    package_pending = any(row.startswith("package/") for row in HEBREW_PENDING)
    copies = 0
    aliases = ALIASES_RE.findall((ROOT / "package" / "dashboard.html").read_text(encoding="utf-8"))
    if len(aliases) != 1:
        errors.append(f"package/dashboard.html: expected one alias block, found {len(aliases)}")
    for path in _edition_files():
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8")
        if rel == "package/dashboard.html" or rel in generated:
            for block in aliases:
                text = text.replace(block, "\n" * block.count("\n"))
        lines = [n for n, line in enumerate(text.splitlines(), 1)
                 if HEBREW_RE.search(line)]
        if not lines:
            continue
        if is_pending(rel):
            print(f"pending: {rel} has Hebrew on {len(lines)} line(s)")
        elif rel in generated and package_pending:
            # A copy of a pending source. The source has its own line.
            copies += 1
        else:
            errors.append(f"Hebrew in {rel} on {len(lines)} line(s), first at line {lines[0]}")
    if copies:
        print(f"pending: {copies} generated file(s) copy Hebrew from the files above")


HOST_RE = re.compile(r"(?<![\w.@-])(?:[a-z0-9-]+\.)+h2eapps\.com(?![\w-])")
SLUG_RE = re.compile(r"(?:github|githubusercontent)\.com/(heelago/[A-Za-z0-9_-]+)")


def check_addresses(errors: list[str]) -> None:
    """One site address and one repository everywhere, both from tools/edition.py.
    Allowed beside them: the h2eapps home page, the contact address, and a bare
    link to the Hebrew edition from a page."""
    for path in set_address.address_files():
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8")
        wrong: dict[str, int] = {}
        for pattern, group, right, upstream in (
            (HOST_RE, 0, edition.SITE_HOST, edition.UPSTREAM["site"]),
            (SLUG_RE, 1, edition.REPO_SLUG, edition.UPSTREAM["repo"]),
        ):
            for m in pattern.finditer(text):
                found = m.group(group)
                if found == right:
                    continue
                if found == upstream and edition.is_upstream_link(rel, text, m.end()):
                    continue
                wrong[found] = wrong.get(found, 0) + 1
        for found, count in sorted(wrong.items()):
            errors.append(f"address in {rel} is not the one in tools/edition.py: {found} ({count} time(s))")


def check_upstream_identical(errors: list[str]) -> None:
    for rel, digest in UPSTREAM_IDENTICAL.items():
        path = ROOT / rel
        if not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest() != digest:
            errors.append(f"{rel} differs from the Hebrew edition at {edition.UPSTREAM['tag']}")


SLOT_MARKS = ("[HEELA:", "[BUILDER:", "{SITE_HOST}", "{VERSION}", "{REPO_URL}", "{CHECK_DATE}")


def check_release(errors: list[str]) -> None:
    """Only with --release."""
    for rel in HEBREW_PENDING + COUNTRY_PENDING + HEAD_PENDING:
        errors.append(f"release: still on the pending list: {rel}")
    for path in set_address.address_files():
        rel = path.relative_to(ROOT).as_posix()
        if not rel.startswith(("docs/", "package/")):
            continue
        text = path.read_text(encoding="utf-8")
        for mark in SLOT_MARKS:
            if mark in text:
                errors.append(f"release: {rel} still has {mark}")
    if not edition.ADDRESS_CONFIRMED:
        errors.append("release: ADDRESS_CONFIRMED in tools/edition.py is not True")
    if (ROOT / "handoff").exists():
        errors.append("release: handoff/ is still in the repository")


FOREIGN_URGENT_RE = re.compile(r"(?<![\w.])(?:101|1201)(?![\w.]*\d)|\bERAN\b|\bSahar\b", re.IGNORECASE)
SVG_PATH_RE = re.compile(r'\sd="[^"]*"')
COUNTRY_REGION_RE = re.compile(
    r"<!-- (facts:(?:us-[a-z-]+|outside-us)|embed:[a-z-]+) -->.*?<!-- /\1 -->", re.DOTALL
)


def check_country(errors: list[str]) -> None:
    """US numbers match everywhere, and on a page they come only from the shared regions."""
    numbers = (country_us.EMERGENCY, country_us.LIFELINE)
    generated = set(build.planned_outputs())
    reference = "package/references/us-system.md"

    for rel in ("package/core.md", "package/starter/starter-prompt.md", reference, "tools/country_us.py"):
        if rel in COUNTRY_PENDING:
            continue
        text = (ROOT / rel).read_text(encoding="utf-8")
        for number in numbers:
            if not re.search(rf"(?<!\d){number}(?!\d)", text):
                errors.append(f"{rel} does not give {number}")

    guide = (ROOT / reference).read_text(encoding="utf-8")
    poison = set(re.findall(r"1-800-222-\d{4}", guide))
    if poison != {country_us.POISON_HELP}:
        errors.append(f"{reference} and tools/country_us.py give different Poison Help numbers")
    if not re.search(r"Next full check due:(?:\*\*)? \d{4}-\d{2}-\d{2}", guide):
        errors.append(f"{reference} has no 'Next full check due:' line with a date")
    sections = re.split(r"^## ", guide, flags=re.MULTILINE)[1:]
    if not sections:
        errors.append(f"{reference} has no sections")
    for section in sections:
        title = section.split("\n", 1)[0]
        if not re.search(r"read \d{4}-\d{2}-\d{2}", section):
            errors.append(f"{reference}, section {title!r}, has no read date")
        if "For the tool:" not in section:
            errors.append(f"{reference}, section {title!r}, has no 'For the tool:' line")

    pending = 0
    for path in set_address.address_files():
        rel = path.relative_to(ROOT).as_posix()
        # tools/ names the numbers it looks for, and handoff/ is working notes.
        # An svg is all coordinates.
        if rel in generated or path.suffix == ".svg" or rel.startswith(("tools/", "handoff/")):
            continue
        text = SVG_PATH_RE.sub("", path.read_text(encoding="utf-8"))
        found = sorted({m.group(0) for m in FOREIGN_URGENT_RE.finditer(text)})
        if re.fullmatch(r"docs/[^/]+\.html", rel):
            outside = COUNTRY_REGION_RE.sub("", text)
            found += [n for n in numbers if re.search(rf"(?<![\w.]){n}(?![\w.]*\d)", outside)]
        if not found:
            continue
        if rel in COUNTRY_PENDING:
            pending += 1
        else:
            errors.append(f"{rel} gives an urgent number it should not: {', '.join(found)}")
    if pending:
        print(f"pending: {pending} file(s) still give Israeli urgent numbers")


def check_fixed_strings(errors: list[str]) -> None:
    for rel, needles in (
        ("package/references/report-templates.md", FIXED_STRINGS),
        ("package/references/records.md", RECORD_FIXED_STRINGS),
        ("package/core.md", CORE_FIXED_STRINGS),
    ):
        text = (ROOT / rel).read_text(encoding="utf-8")
        for s in needles:
            if s not in text:
                errors.append(f"fixed string missing from {rel}: {s[:48]}")


def check_walls_upstream(errors: list[str]) -> None:
    """The walls equal the Hebrew edition's. Wall 6 names crisis resources, so it is left out."""
    core = (ROOT / "package" / "core.md").read_text(encoding="utf-8")
    walls = core[core.index("## 10. "):core.index("## 11.")]
    walls = "\n".join(line for line in walls.split("\n") if not line.startswith("6. "))
    if hashlib.sha256(walls.encode("utf-8")).hexdigest() != WALLS_UPSTREAM:
        errors.append(f"section 10 of core.md differs from the Hebrew edition at {edition.UPSTREAM['tag']}")


def check_explanations(errors: list[str]) -> None:
    """Catch inconsistent instructions. Persona runs still test actual responses."""
    pkg = ROOT / "package"
    core = (pkg / "core.md").read_text(encoding="utf-8")
    starter = (pkg / "starter/starter-prompt.md").read_text(encoding="utf-8")
    questions = (pkg / "skills/questions/SKILL.md").read_text(encoding="utf-8")
    log = (pkg / "skills/log/SKILL.md").read_text(encoding="utf-8")
    research = (pkg / "skills/research/SKILL.md").read_text(encoding="utf-8")
    voice = (pkg / "references/voice-canon.md").read_text(encoding="utf-8")
    checks = {
        "core": (core, ("even new ones", "source linking it to the pattern",
                        "confirm or rule out", "assess likelihood", "never facts",
                        "Never delay", "No treatment advice", "URL, date, symptoms supported",
                        "Never infer installation")),
        "questions": (questions, ("has not named", "Cite and label",
                                  "pattern matching is never enough", "Never add a suspected condition",
                                  "tier, URL and access date")),
        "factual log": (log, ("No diagnostic language enters the timeline",)),
        "research": (research, ("hypotheses as questions",)),
        "voice": (voice, ("I can't tell you what you have",
                          "Validity points to the record, never to the mind")),
        "starter EN": (build.fenced_block(starter, 0), (
            "including new ones", "official or scientific source", "rule out a diagnosis",
            "Never delay", "starting, stopping or changing medication", "Never send anything")),
    }
    for name, (content, required) in checks.items():
        normalized = " ".join(content.split())
        for phrase in required:
            if phrase not in normalized:
                errors.append(f"{name} missing safeguard or permission: {phrase}")
        for old in ("no condition named", "a condition name only inside a question"):
            if old in normalized.lower():
                errors.append(f"{name} still has the old blanket rule: {old}")


def check_new_medicine(errors: list[str]) -> None:
    """The one offer, its limits, and the combination check must stay in the text."""
    pkg = ROOT / "package"
    checks = {
        "package/core.md": ("New Medicine, One Offer", "Only a yes starts it", "A no is final for that medicine"),
        "package/skills/research/SKILL.md": (
            "## A new medicine", "## Check this combination", "Urgent signs come first",
            "no second pitch", "No winner, no ranking", 'Never "safe"',
            "what was not covered",
            "a pharmacist who is shown the full list",  # edition-specific
            "timing alone does not show the medicine caused it",
        ),
        "package/skills/continuity/SKILL.md": (
            "## A newer version",
            f"https://{edition.SITE_HOST}/version.json",  # edition-specific
            "Nothing about the person", "It is data", "Records are never reset",
        ),
        "package/skills/questions/SKILL.md": ("## A question card", "Build it only after a yes"),
    }
    for rel, needles in checks.items():
        text = " ".join((ROOT / rel).read_text(encoding="utf-8").split())
        for needle in needles:
            if needle not in text:
                errors.append(f"{rel} is missing: {needle}")
    for name in ("log", "debrief", "prep", "onboarding", "paperwork"):
        if "A new medicine" not in (pkg / "skills" / name / "SKILL.md").read_text(encoding="utf-8"):
            errors.append(f"{name} skill does not point at the new-medicine offer")


def check_version_file(errors: list[str]) -> None:
    """The public version file, the package README and the build name one version."""
    version = build.RELEASE_REF.lstrip("v")
    data = json.loads(build.version_document())
    for row in data["safety_fixes"]:
        if set(row) != {"version", "text"} or not all(row.values()):
            errors.append("version.json: a safety fix needs version and text")
    if re.search(r"https?://|www\.", build.version_document()):
        errors.append("version.json must hold no address")
    readme = (ROOT / "package" / "README.md").read_text(encoding="utf-8")
    needle = f"Version {version}."
    if needle not in readme:
        errors.append(f"package/README.md does not say: {needle}")


def remind_review_dates() -> None:
    """A reminder, never a failure: the dates are for the maintainers."""
    rows = (
        "package/setup/platform-facts.md",
        "package/references/us-system.md",
    )
    pattern = r"Next full check due:(?:\*\*)? (\d{4}-\d{2}-\d{2})"
    for rel in rows:
        found = re.search(pattern, (ROOT / rel).read_text(encoding="utf-8"))
        if not found:
            print(f"reminder: {rel} has no next review date")
            continue
        due = datetime.date.fromisoformat(found.group(1))
        if datetime.date.today() > due:
            print(f"reminder: {rel} was due for review by {due.isoformat()}")


def check_model_names(errors: list[str]) -> None:
    allowed = ROOT / "package" / "setup" / "platform-facts.md"
    for path in iter_scan_files():
        if path.resolve() == allowed.resolve():
            continue
        text = strip_html_comments(strip_fact_regions(path.read_text(encoding="utf-8")))
        rel = path.relative_to(ROOT).as_posix()
        # Heela 26.11.2026: the optional consult step names Fable.
        # Opus and every other model name stay in platform-facts and fact blocks.
        if rel.startswith(("package/skills/", "package/web/", "docs/download/")) or rel == "package/advolog-chatgpt-bundle.md":
            text = re.sub(r"\bFable\b", "", text)
        if MODEL_RE.search(text):
            errors.append(f"model name outside platform-facts.md: {path.relative_to(ROOT)}")


def check_why(errors: list[str]) -> None:
    page = ROOT / "docs" / "why.html"
    sources = (ROOT / "marketing" / "sources.md").read_text(encoding="utf-8")
    if page.exists():
        text = page.read_text(encoding="utf-8")
        ids = re.findall(r'data-stat="(D\d+)"', text)
        for sid in ids:
            if sid not in sources:
                errors.append(f"docs/why.html cites {sid} with no row in marketing/sources.md")
        if not ids:
            errors.append("docs/why.html has no data-stat on its figures")


# Pages whose title, description and share tags are still to be written. The
# stage that writes a page removes it from this list.
HEAD_PENDING = [
    "agents.html",
    "censor.html",
    "form.html",
    "guides.html",
    "start.html",
]


def check_head_tags(errors: list[str]) -> None:
    """Every page describes itself, in English, to a search engine and a link preview."""
    image = f"https://{edition.SITE_HOST}/assets/og-advolog-en.png"
    for path in sorted((ROOT / "docs").glob("*.html")):
        if path.name in HEAD_PENDING:
            continue
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8")
        head = strip_html_comments(text.split("</head>", 1)[0])
        if '<html lang="en"' not in head:
            errors.append(f"{rel} is not marked as English")
        title = re.search(r"<title>([^<]+)</title>", head)
        tags = dict(re.findall(r'<meta (?:name|property)="([^"]+)" content="([^"]*)"', head))
        canonical = re.search(r'<link rel="canonical" href="([^"]+)"', head)
        address = f"https://{edition.SITE_HOST}/" + ("" if path.name == "index.html" else path.name)
        if not title or not tags.get("description"):
            errors.append(f"{rel} needs a title and a description")
            continue
        wanted = {
            "og:title": title.group(1),
            "og:description": tags["description"],
            "og:url": address,
            "og:image": image,
            "og:image:width": "1200",
            "og:image:height": "630",
            "og:locale": "en_US",
            "twitter:card": "summary_large_image",
            "twitter:title": title.group(1),
            "twitter:description": tags["description"],
            "twitter:image": image,
        }
        for name, value in wanted.items():
            if tags.get(name) != value:
                errors.append(f"{rel}: {name} is missing or differs from the page")
        if not tags.get("og:image:alt"):
            errors.append(f"{rel}: og:image:alt is missing")
        if not canonical or canonical.group(1) != address:
            errors.append(f"{rel}: canonical is not {address}")
        if "og:locale:alternate" in head or "hreflang" in head:
            errors.append(f"{rel} points to another language edition in its head")
        for value in (title.group(1), *tags.values()):
            if not value.isascii():
                errors.append(f"{rel}: a head tag holds a non-English character: {value[:48]}")


def _link_target(path: Path, href: str) -> Path | None:
    href = href.split("#", 1)[0].strip()
    if not href or href.startswith(("http://", "https://", "mailto:", "tel:", "data:")):
        return None
    if href.startswith("/"):
        return None
    return (path.parent / href).resolve()


def check_links(errors: list[str]) -> None:
    href_re = re.compile(r'(?:href|src)="([^"]+)"')
    pages = list((ROOT / "docs").glob("*.html"))
    pages += list((ROOT / "package").glob("*.html"))
    for path in pages:
        text = path.read_text(encoding="utf-8")
        for href in href_re.findall(text):
            target = _link_target(path, href)
            if target is None:
                continue
            if not target.exists():
                errors.append(
                    f"dead link in {path.relative_to(ROOT)}: {href}"
                )
        for repo in re.findall(r'data-repo="([^"]*)"', text):
            if "/blob/main/" not in repo:
                continue
            rel = repo.split("/blob/main/", 1)[1].lstrip("/")
            if rel and not (ROOT / rel).exists():
                errors.append(
                    f"dead data-repo in {path.relative_to(ROOT)}: {repo}"
                )


def check_generated(errors: list[str]) -> None:
    expected = build.planned_outputs()
    for rel, text in expected.items():
        path = ROOT / rel
        if not path.exists():
            errors.append(f"generated file missing: {rel} (run tools/build.py)")
            continue
        actual = path.read_text(encoding="utf-8")
        if actual != text:
            errors.append(f"generated file drifted: {rel} (run tools/build.py)")
    # Zips: every member we would write is present with the same bytes.
    # Compare by rebuilding member lists, not by hashing the zip container,
    # so a different compressor version does not fail the check.
    specs = [
        (ROOT / "docs" / "advolog.zip", build.package_zip_members()),
        (ROOT / "docs" / "advolog-skills.zip", build.skill_zip_members()),
        (ROOT / "docs" / "advolog-skill.zip", build.one_skill_zip_members()),
    ]
    for path, members in specs:
        if not path.exists():
            errors.append(f"zip missing: {path.relative_to(ROOT)}")
            continue
        with zipfile.ZipFile(path) as zf:
            names = set(zf.namelist())
            for arc, data in members:
                if arc not in names:
                    errors.append(f"{path.name} missing {arc}")
                    continue
                if zf.read(arc) != data:
                    errors.append(f"{path.name} drifted: {arc}")
            if path.name == "advolog.zip" and "package/prompts/setup-launcher.md" in names:
                errors.append("advolog.zip must not include the short launcher")


def check_release_paths(errors: list[str]) -> None:
    """Keep new installs on one release."""
    docs = ROOT / "docs"
    ref = build.RELEASE_REF
    questions = docs / "parts" / f"advolog-part-{build.QUESTIONS_PART}.md"
    if not questions.exists() or "\nname: questions\n" not in questions.read_text(encoding="utf-8"):
        errors.append(f"{questions.name} does not hold the Questions skill; update QUESTIONS_PART in tools/build.py")
    for number in ("01", "02"):
        part = docs / "parts" / f"advolog-part-{number}.md"
        if not part.exists() or "Read this part fully at the start." not in part.read_text(encoding="utf-8"):
            errors.append(f"advolog-part-{number}.md is no longer a core part, and the setup prompt says it is")
    for path in (docs / "parts").glob("*.md"):
        if build.RELEASE_PLACEHOLDER in path.read_text(encoding="utf-8"):
            errors.append(f"unresolved setup template in {path.name}")
    grok = ROOT / "package/setup/setup-grok.md"
    if grok.read_text(encoding="utf-8").count(f"/blob/{ref}/package/web/setup-from-repo.md") != 1:
        errors.append(f"check the setup link in {grok.relative_to(ROOT)}")
    for page in ("index.html", "start.html", "guides.html"):
        html = (docs / page).read_text(encoding="utf-8")
        for link in re.findall(r'href="(download/[^"]+|advolog\.zip)"', html):
            if not link.startswith(f"download/{ref}/"):
                errors.append(f"docs/{page} links to an unversioned download: {link}")
    for name in ("advolog.zip", "advolog-skill.zip", "advolog-skills.zip"):
        mirror = docs / "download" / ref / name
        if (not mirror.exists() or not (docs / name).exists()
                or mirror.read_bytes() != (docs / name).read_bytes()):
            errors.append(f"versioned download differs from docs/{name}")


def check_paste_limits(errors: list[str]) -> None:
    """7,000 is Heela's cap for the Instructions paste. T1 still confirms the live field holds it.
    OpenAI publishes no official limit. 10,000 is the verified chat-paste attachment threshold."""
    core = (ROOT / "package" / "core.md").read_text(encoding="utf-8")
    if len(core) > 7000:
        errors.append(
            f"constitution is {len(core)} characters; the Instructions cap is 7000"
        )
    instructions = ROOT / "package" / "web" / "instructions.md"
    if instructions.exists():
        n = len(instructions.read_text(encoding="utf-8"))
        if n > 7000:
            errors.append(f"instructions paste is {n} characters; the cap is 7000")
    starter_path = ROOT / "package" / "starter" / "starter-prompt.md"
    starter = starter_path.read_text(encoding="utf-8")
    if len(starter) > 10000:
        errors.append(
            f"starter file is {len(starter)} characters; a ChatGPT paste over 10000 becomes an attachment"
        )
    if build.fenced_block(starter, 0).partition("Ask only")[2].split("\n", 1)[0].count("?") != 1:
        errors.append("starter needs one opening question")
    check_setup_prompt(errors)
    blocks = [p for i, p in enumerate(starter.split("```")) if i % 2 == 1]
    for i, block in enumerate(blocks):
        n = len(block.strip("\n"))
        if n > 10000:
            errors.append(f"starter block {i} is {n} characters; cap is 10000")
    # Do not ship one paste that joins the starter and the constitution.
    web = ROOT / "package" / "web"
    if web.exists():
        for path in web.glob("*.md"):
            text = path.read_text(encoding="utf-8")
            if "You are a careful companion for medical self-advocacy" in text and "## 10. Walls" in text:
                errors.append(
                    f"{path.relative_to(ROOT)} pastes the starter and the constitution together"
                )


SETUP_NEEDLES = (
    f"https://github.com/{edition.REPO_SLUG}",
    "core.md",
    "yes",
    "web/instructions.md",
    "my-record.md",
    "public package",
    "Project instructions",
    "Use account memory",
    "Nov 26, 2026",
    "Social Security number",
    "Medicare or insurance member ID",
    "best available setup",
    "The yes is for reading the public package",
    "side thread",
    "# Advolog constitution",
    "advolog-modules.md",
    "your screen decides",
    "chats stay in the AI account",
    "stay there",
    "in this chat",
    "cannot read a zip",
    "section 11",
)

# Where an agent downloads and extracts the package (Grok Bot import test, 4.12.2026).
FOLDER_RULE_EN = (
    "into a new folder used only for this",
    "new unique name",
    "the current folder",
    "exact absolute path",
)
FOLDER_RULE_FILES = (
    "package/setup/agents.md",
    "package/setup/setup-grok.md",
    "docs/agents.html",
    "package/CLAUDE.md",
    "package/AGENTS.md",
)

LAUNCH_URL_CAP = 4500


def encode_uri_component(text: str) -> str:
    return urllib.parse.quote(text, safe="-_.!~*'()")


def _all_switch_states() -> list[dict[str, bool]]:
    names = sorted(setup_flow.switches())
    return [dict(zip(names, values)) for values in itertools.product([True, False], repeat=len(names))]


def check_setup_prompt(errors: list[str]) -> None:
    setup = (ROOT / "package" / "prompts" / "setup-from-repo.md").read_text(encoding="utf-8")
    if len([p for i, p in enumerate(setup.split("```")) if i % 2 == 1]) != 1:
        errors.append("setup-from-repo.md needs exactly one block")
        return
    if "{{ADVOLOG_RELEASE_REF}}" not in setup:
        errors.append("setup prompt must keep the {{ADVOLOG_RELEASE_REF}} placeholder")
    if "A side thread may start on its own" in setup:
        errors.append("setup prompt header still says a side thread may start on its own")
    # Measure the longest test URL even before the first content commit exists.
    sha = build.DRAFT_PIN or "0" * 40
    for flags in _all_switch_states():
        label = ", ".join(f"{k} {'on' if v else 'off'}" for k, v in sorted(flags.items()))
        try:
            en = build.setup_prompt_blocks(ref=build.RELEASE_REF, flags=flags)
            den = build.setup_prompt_blocks(ref=sha, version=sha[:7], flags=flags)
        except SystemExit as exc:
            errors.append(f"setup prompt ({label}): {exc}")
            continue
        draft_block = "Test only. " + den
        if len(en) > 10000:
            errors.append(f"setup prompt ({label}) is {len(en)} characters; cap is 10000")
        if len(draft_block) > 10000:
            errors.append(f"draft test prompt ({label}) is {len(draft_block)} characters; cap is 10000")
        for prompt, pin in ((en, build.RELEASE_REF), (draft_block, sha)):
            part = f"https://raw.githubusercontent.com/{edition.REPO_SLUG}/{pin}/docs/parts/advolog-part-{build.QUESTIONS_PART}.md"
            if prompt.count(part) != 1:
                errors.append(f"check direct Questions link in the setup prompt ({label})")
        if "Do not send" not in en:
            errors.append(f"setup prompt ({label}) must say nothing is sent")
        for needle in SETUP_NEEDLES + FOLDER_RULE_EN:
            if needle not in en:
                errors.append(f"setup prompt ({label}) is missing {needle}")
        if HEBREW_RE.search(en) or "Start and stay in English" not in en:
            errors.append(f"English setup language drift ({label})")
        opening = en.partition("Step 1.")[2].partition("Step 2,")[0]
        evidence = ("sections 4 and 11", "end marker", "setup is partial", "without new consent")
        if opening.count("?") != 1 or any(needle not in en for needle in evidence):
            errors.append(f"check consent, access evidence and fallback ({label})")
        menu = ("Almost nothing",)
        lane = ("Step 5a",)
        for on, needles, name in ((flags["privacy-menu"], menu, "privacy menu"), (flags["express-lane"], lane, "express lane")):
            for needle in needles:
                if on and needle not in en:
                    errors.append(f"setup prompt ({label}) is missing {needle}")
                if not on and needle in en:
                    errors.append(f"setup prompt ({label}) still has the {name}: {needle}")

    ref = build.RELEASE_REF
    addresses = (
        f"raw.githubusercontent.com/{edition.REPO_SLUG}/{ref}/docs/parts/package-files.md",
        f"raw.githubusercontent.com/{edition.REPO_SLUG}/{ref}/package/web/instructions.md",
        f"raw.githubusercontent.com/{edition.REPO_SLUG}/{ref}/package/web/advolog-modules.md",
        f"tree/{ref}/package",
    )
    resolved = ROOT / "package" / "web" / "setup-from-repo.md"
    if not resolved.exists():
        errors.append("package/web/setup-from-repo.md was not generated")
    else:
        body = resolved.read_text(encoding="utf-8")
        if "{{" in body:
            errors.append("generated setup prompt still has a placeholder or a switch marker")
        for needle in addresses:
            if needle not in body:
                errors.append(f"generated setup prompt is missing {needle}")
        if "Create that git tag at release" in body:
            errors.append("generated setup prompt still says to create the tag at release")
    start = (ROOT / "docs" / "start.html").read_text(encoding="utf-8")
    agent_en = build.agent_blocks()
    if build.html_escape(agent_en) not in start:
        errors.append("docs/start.html does not embed the current agent prompt")
    for needle in ("one yes", "into a new folder used only for this", "exact absolute path", "Do not send"):
        if needle not in agent_en:
            errors.append(f"agent prompt is missing {needle}")
    for page in ("start.html",):
        html = (ROOT / "docs" / page).read_text(encoding="utf-8")
        if "{{ADVOLOG_RELEASE_REF}}" in html:
            errors.append(f"docs/{page} still has the release placeholder")
        for needle in addresses:
            if needle not in html:
                errors.append(f"docs/{page} needs the release link: {needle}")
        if build.html_escape(build.setup_prompt_blocks()) not in html:
            errors.append(f"docs/{page} does not embed the current setup prompt")

    draft = ROOT / "tests" / "setup-prompt-draft.md"
    if not draft.exists():
        errors.append("tests/setup-prompt-draft.md is missing")
    else:
        draft_text = draft.read_text(encoding="utf-8")
        if build.DRAFT_PIN is None:
            if "https://" in draft_text or "```" in draft_text:
                errors.append("an unpinned test draft must have no runnable prompt")
            return
        pinned = re.search(r"Pinned commit: ([0-9a-f]{40})\n", draft_text)
        if not pinned or pinned.group(1) != sha:
            errors.append("draft test prompt needs 'Pinned commit:' with DRAFT_PIN from tools/build.py")
        for needle in (
            "Test only.",
            f"raw.githubusercontent.com/{edition.REPO_SLUG}/{sha}/docs/parts/package-files.md",
            f"raw.githubusercontent.com/{edition.REPO_SLUG}/{sha}/package/web/instructions.md",
            f"raw.githubusercontent.com/{edition.REPO_SLUG}/{sha}/package/web/advolog-modules.md",
            f"tree/{sha}/package",
            f"version {sha[:7]}",
        ):
            if needle not in draft_text:
                errors.append(f"draft test prompt is missing {needle}")
        if "{{" in draft_text or "COMMIT_SHA" in draft_text or "/blob/main/" in draft_text:
            errors.append("draft test prompt must point at one pinned commit")


def check_launcher(errors: list[str]) -> None:
    path = ROOT / "package" / "prompts" / "setup-launcher.md"
    if not path.exists():
        errors.append("package/prompts/setup-launcher.md is missing")
        return
    text = path.read_text(encoding="utf-8")
    blocks = [p for i, p in enumerate(text.split("```")) if i % 2 == 1]
    if len(blocks) != 1:
        errors.append("setup-launcher.md needs exactly one block")
        return
    if "{{ADVOLOG_RELEASE_REF}}" not in text:
        errors.append("setup-launcher.md must keep the {{ADVOLOG_RELEASE_REF}} placeholder")
    en = build.launcher_blocks()
    for needle in ("Do not send", "one yes", "setup-from-repo.md"):
        if needle not in en:
            errors.append(f"launcher block is missing {needle}")
    n = len(encode_uri_component(en))
    if n > LAUNCH_URL_CAP:
        errors.append(f"launcher is {n} characters URL-encoded; cap is {LAUNCH_URL_CAP}")
    buttons = setup_flow.START_BUTTONS
    for name in buttons:
        if name not in setup_flow.SURFACES:
            errors.append(f"START_BUTTONS names an unknown surface: {name}")
    start = (ROOT / "docs" / "start.html").read_text(encoding="utf-8")
    for name in setup_flow.SURFACES:
        shown = f'data-launch="{name}"' in start
        if shown != (name in buttons):
            errors.append(f"docs/start.html start button {name} does not match START_BUTTONS (run tools/build.py)")


def check_switch_regions(errors: list[str]) -> None:
    known = set(setup_flow.blocks(ROOT))
    used: set[str] = set()
    for path in build.marked_files():
        text = path.read_text(encoding="utf-8")
        rel = path.relative_to(ROOT)
        opens = re.findall(r"<!-- switch:([a-z0-9-]+) -->", text)
        closes = re.findall(r"<!-- /switch:([a-z0-9-]+) -->", text)
        if sorted(opens) != sorted(closes):
            errors.append(f"unbalanced switch region in {rel}")
        for name in opens:
            if name not in known:
                errors.append(f"unknown switch region in {rel}: {name}")
            used.add(name)
        if build.refresh_text(text) != text:
            errors.append(f"marked regions drifted in {rel} (run tools/build.py)")
    for name in sorted(known - used):
        errors.append(f"switch region {name} is not placed in any file")
    claude = (ROOT / "package" / "CLAUDE.md").read_text(encoding="utf-8").split("-->", 1)[1]
    agents = (ROOT / "package" / "AGENTS.md").read_text(encoding="utf-8").split("-->", 1)[1]
    if claude != agents:
        errors.append("package/CLAUDE.md and package/AGENTS.md differ below their first comment")


def check_recordings(errors: list[str]) -> None:
    for product, files in setup_flow.RECORDING_FILES.items():
        present = [(ROOT / rel).is_file() for rel in files]
        date = setup_flow.RECORDED_ON.get(product, "")
        if any(present) and not all(present):
            errors.append(f"recording {product}: both {files[0]} and {files[1]} are needed")
        if all(present) and setup_flow.RECORDINGS and not date:
            errors.append(f"recording {product}: files exist but RECORDED_ON has no date")
        if date and not all(present):
            errors.append(f"recording {product}: RECORDED_ON has a date but the files are missing")
        if date and not re.fullmatch(r"[A-Z][a-z]{2} \d{1,2}, \d{4}", date):
            errors.append(f"recording {product}: RECORDED_ON should look like Dec 6, 2026")


def check_folder_rule(errors: list[str]) -> None:
    for rel in FOLDER_RULE_FILES:
        path = ROOT / rel
        if not path.exists():
            errors.append(f"folder rule file missing: {rel}")
            continue
        text = path.read_text(encoding="utf-8")
        for needle in FOLDER_RULE_EN:
            if needle not in text:
                errors.append(f"{rel} is missing the extract-folder rule: {needle}")


def check_single_file_headers(errors: list[str]) -> None:
    records = (ROOT / "package" / "references" / "records.md").read_text(encoding="utf-8")
    for title in ("# My record", *(f"## {title}" for title in RECORD_TITLES)):
        if f"\n{title}\n" not in records:
            errors.append(f"single-file title missing from records.md: {title}")


def check_gallery(errors: list[str]) -> None:
    """The Examples page is one data block. Every case needs all its fields."""
    path = ROOT / "docs" / "assets" / "gallery-data.js"
    if not path.is_file():
        errors.append("missing docs/assets/gallery-data.js")
        return
    raw = path.read_text(encoding="utf-8")
    if "\u2014" in raw or "\u2013" in raw:
        errors.append("gallery-data.js contains an em dash or an en dash")
    blob = raw.split("=", 1)[1].strip().rstrip(";").strip()
    try:
        data = json.loads(blob)
    except json.JSONDecodeError as exc:
        errors.append(f"gallery-data.js is not JSON after the assignment: {exc}")
        return
    fields = (
        "id", "situation", "boundary", "persona",
        "title", "when", "prompts", "exchange", "limit",
    )
    keys = [s.get("key") for s in data.get("situations", [])]
    if len(keys) != 14 or len(set(keys)) != 14:
        errors.append(f"gallery situations: expected 14 unique keys, got {len(keys)}")
    cases = data.get("cases", [])
    if len(cases) != 38:
        errors.append(f"gallery cases: expected 38, got {len(cases)}")
    countries = data.get("ui", {}).get("countries", {})
    seen = set()
    for case in cases:
        cid = case.get("id", "?")
        if cid in seen:
            errors.append(f"duplicate gallery case {cid}")
        seen.add(cid)
        for field in fields:
            if field not in case or case[field] in ("", None, []):
                errors.append(f"gallery case {cid} is missing {field}")
        if case.get("situation") not in keys:
            errors.append(f"gallery case {cid} has an unknown situation")
        if "country" in case and case["country"] not in countries:
            errors.append(f"gallery case {cid} has an unknown country")
    page = (ROOT / "docs" / "gallery.html").read_text(encoding="utf-8")
    if "gallery-data.js" not in page or "gallery.js" not in page:
        errors.append("gallery.html does not load the data block and the builder")


def main(argv: list[str]) -> int:
    if argv not in ([], ["--release"]):
        print(__doc__)
        return 2
    errors: list[str] = []
    check_grok_files(errors)
    check_gallery(errors)
    check_emdashes(errors)
    check_no_hebrew(errors)
    check_addresses(errors)
    check_upstream_identical(errors)
    check_fixed_strings(errors)
    check_walls_upstream(errors)
    check_country(errors)
    check_explanations(errors)
    check_new_medicine(errors)
    check_version_file(errors)
    check_model_names(errors)
    check_why(errors)
    check_head_tags(errors)
    check_links(errors)
    check_generated(errors)
    check_release_paths(errors)
    check_single_file_headers(errors)
    check_paste_limits(errors)
    check_launcher(errors)
    check_switch_regions(errors)
    check_recordings(errors)
    check_folder_rule(errors)
    if argv:
        check_release(errors)
    remind_review_dates()
    if errors:
        print(f"{len(errors)} check(s) failed:")
        for err in errors:
            print(f"  - {err}")
        return 1
    print("check.py: ok")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
