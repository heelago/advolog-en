"""Setup-flow switches. Plain Python, no dependencies.

The three switches below are on (Dec 4, 2026). Flip one value here, then run

    python3 tools/build.py
    python3 tools/check.py

Every on and off state builds and passes check.py. tools/flow_states.py runs
each state in a scratch copy and reports. Nothing else needs editing to flip a
switch: the build rewrites every marked region from this file.

Where a switch shows up:
- the setup prompt, package/prompts/setup-from-repo.md, in {{#name}} sections
- site and guide copy, between <!-- switch:NAME --> and <!-- /switch:NAME -->
"""

from __future__ import annotations

from pathlib import Path

# ---------------------------------------------------------------------------
# The switches
# ---------------------------------------------------------------------------

# Express lane: "start right here, in this chat", with the constitution read
# or pasted in full. Off removes the path question (step 4) and step 5a, and
# keeps the standing rule in package/CLAUDE.md and AGENTS.md word for word.
EXPRESS_LANE = True

# Privacy menu: three choices for how much to share, before any health detail.
# Off: one skippable training step for everyone, with no menu.
PRIVACY_MENU = True

# Recordings: two silent screen recordings on docs/start.html. On, with no
# media files yet, leaves an empty slot and changes nothing a reader sees.
# A figure appears only when both files for a product exist and its date is set.
RECORDINGS = True
RECORDED_ON = {"claude": "", "chatgpt": ""}  # e.g. "Dec 6, 2026", set with the files

# Start buttons (?q= links), per surface: () or ("claude",) or ("claude", "chatgpt").
# Only after a dated test of the link on that surface.
START_BUTTONS: tuple[str, ...] = ()

# ---------------------------------------------------------------------------

SURFACES = {
    "claude": {
        "base": "https://claude.ai/new",
        "class": "btn brass",
        "en": "Start in Claude",
    },
    "chatgpt": {
        "base": "https://chatgpt.com/",
        "class": "btn line",
        "en": "Start in ChatGPT",
    },
}

RECORDING_FILES = {
    "claude": ("docs/media/setup-claude.mp4", "docs/media/setup-claude.png"),
    "chatgpt": ("docs/media/setup-chatgpt.mp4", "docs/media/setup-chatgpt.png"),
}


def switches() -> dict[str, bool]:
    """Names used in {{#name}} sections of the setup prompt."""
    return {
        "express-lane": EXPRESS_LANE,
        "privacy-menu": PRIVACY_MENU,
    }


def recording_ready(root: Path, product: str) -> bool:
    return RECORDINGS and bool(RECORDED_ON.get(product)) and all(
        (root / rel).is_file() for rel in RECORDING_FILES[product]
    )


def _pick(tt: str, tf: str, ft: str, ff: str) -> str:
    """By (PRIVACY_MENU, EXPRESS_LANE)."""
    return {
        (True, True): tt,
        (True, False): tf,
        (False, True): ft,
        (False, False): ff,
    }[(PRIVACY_MENU, EXPRESS_LANE)]


def _pair(he: str, en: str) -> str:
    """Site copy in this edition's one language. The first argument stays unused, so a
    change ported from the Hebrew edition still lands on the same lines."""
    return en


# ---------------------------------------------------------------------------
# Both questions: copy that counts the questions after the yes
# ---------------------------------------------------------------------------

def _get_intro() -> str:
    en_mid = _pick(
        "Then you are asked how much to share, and where to start.",
        "Then you are asked how much to share.",
        "Then you are asked where to start.",
        "",
    )
    en = f"A new chat in Claude or ChatGPT. You answer yes, and the assistant reads the public package. {en_mid}".strip()
    return _pair("", en)


def _start_questions_en() -> str:
    return _pick(
        "Then you are asked how much to share, and where to start.",
        "Then you are asked how much to share.",
        "Then you are asked where to start.",
        "",
    )


def _readme_en() -> str:
    return _pick(
        "Then you are asked how much to share, and where to start.",
        "Then you are asked how much to share.",
        "Then you are asked where to start.",
        "",
    )


def _package_readme_en() -> str:
    return _pick(
        "Then you are asked how much to share, and where to start.",
        "Then you are asked how much to share.",
        "Then you are asked where to start.",
        "",
    )


def _setup_claude_en() -> str:
    return _pick(
        "then asks how much you want to share and where to start",
        "then asks how much you want to share",
        "then asks where to start",
        "then sets up a project with you",
    )


def _matrix_en() -> str:
    return "\n"


# ---------------------------------------------------------------------------
# Privacy menu
# ---------------------------------------------------------------------------

def _start_privacy() -> str:
    if PRIVACY_MENU:
        en = (
            "You can share almost nothing, or symptoms and notes, or results and letters too. "
            "You can skip it. If your screen looks different, your screen decides."
        )
    else:
        en = (
            "Before health details: you can turn off training on chats, and cover names and "
            "ID numbers before an upload. You can skip it. If your screen looks different, your screen decides."
        )
    return f"\n<li>{_pair('', en)}</li>\n"


# ---------------------------------------------------------------------------
# Express lane
# ---------------------------------------------------------------------------

def _start_path() -> str:
    if not EXPRESS_LANE:
        return ""
    en = (
        "You can start here in the chat or in a project, and move to a project later."
    )
    return f"\n<li>{_pair('', en)}</li>\n"


def _guides_en() -> str:
    if EXPRESS_LANE:
        return "The assistant asks whether to read the package, then how much to share and where to start."
    return "The assistant asks whether to read the package, then sets up a project."


EXPRESS_RULE_OFF = "Do not begin onboarding in a chat that will not keep those instructions."
EXPRESS_RULE_ON = (
    "Do not begin onboarding in a chat that will not keep those instructions, unless the person "
    "chose to start in that chat and the constitution was read or pasted there in full."
)


# ---------------------------------------------------------------------------
# Start buttons
# ---------------------------------------------------------------------------

def _start_buttons() -> str:
    if not START_BUTTONS:
        return ""
    links = []
    for name in START_BUTTONS:
        s = SURFACES[name]
        links.append(
            f'  <a class="{s["class"]}" data-launch="{name}" href="{s["base"]}" target="_blank" rel="noopener">'
            f'{s["en"]}</a>'
        )
    if len(START_BUTTONS) == 1:
        product = "Claude" if START_BUTTONS[0] == "claude" else "ChatGPT"
        en_open = f"The button opens a new chat in {product} with a short instruction already written in the box."
    else:
        en_open = "The button opens a new chat with a short instruction already written in the box."
    en = (
        f"{en_open} Read it and send it. If the box is empty, or you were asked to sign in and the text "
        "is gone, come back here and copy the instruction with the button below. Privacy is the same as "
        "pasting by hand, no more and no less."
    )
    return (
        "\n"
        '<div class="copybar" id="launchbar">\n'
        + "\n".join(links)
        + "\n</div>\n"
        f'<p class="muted small">{_pair("", en)}</p>\n'
        '<pre id="launchEn" hidden><!-- embed:launcher-en -->\n<!-- /embed:launcher-en --></pre>\n'
    )


# ---------------------------------------------------------------------------
# Recordings
# ---------------------------------------------------------------------------

RECORDING_CAPTIONS = {
    "claude": (
        "The clicks in a Claude project, no sound: a new project, pasting the instructions, uploading "
        "the file. Recorded on {date} on a test account, with an invented project name. If your screen "
        "looks different, your screen decides."
    ),
    "chatgpt": (
        "The clicks in a ChatGPT project, no sound: a new project, pasting the instructions, uploading "
        "the file. Recorded on {date} on a test account, with an invented project name. If your screen "
        "looks different, your screen decides."
    ),
}


def _recording(root: Path, product: str) -> str:
    if not RECORDINGS:
        return ""
    video, poster = (Path(p).relative_to("docs").as_posix() for p in RECORDING_FILES[product])
    if not recording_ready(root, product):
        return (
            f"<!-- Recording slot, {product}: empty until {RECORDING_FILES[product][0]} and "
            f"{RECORDING_FILES[product][1]} exist and RECORDED_ON in tools/setup_flow.py has a date. -->"
        )
    date = RECORDED_ON[product]
    en = RECORDING_CAPTIONS[product].format(date=date)
    return (
        "\n"
        '<figure class="shot screen" style="border-style:solid">\n'
        f'  <video src="{video}" poster="{poster}" muted loop playsinline controls preload="none" width="640"></video>\n'
        f'  <figcaption class="small">{_pair("", en)}</figcaption>\n'
        "</figure>\n"
    )


def _recordings_link(root: Path) -> str:
    if not any(recording_ready(root, p) for p in RECORDING_FILES):
        return ""
    return " A short video of the clicks is on the first ten minutes page."


# ---------------------------------------------------------------------------

def blocks(root: Path) -> dict[str, str]:
    """Region name -> body, for <!-- switch:NAME --> ... <!-- /switch:NAME -->."""
    return {
        # both questions
        "flow-get-intro": _get_intro(),
        "flow-start-questions-en": _start_questions_en(),
        "flow-readme-en": _readme_en(),
        "flow-package-readme-en": _package_readme_en(),
        "flow-setup-claude-en": _setup_claude_en(),
        "flow-matrix-en": _matrix_en(),
        # privacy menu
        "privacy-start": _start_privacy(),
        # express lane
        "express-start": _start_path(),
        "express-faq-en": "You can start in that same chat, with no project. " if EXPRESS_LANE else "",
        "express-guides-en": _guides_en(),
        "express-rule": EXPRESS_RULE_ON if EXPRESS_LANE else EXPRESS_RULE_OFF,
        # start buttons
        "buttons-launchbar": _start_buttons(),
        # recordings
        "recordings-claude": _recording(root, "claude"),
        "recordings-chatgpt": _recording(root, "chatgpt"),
        "recordings-link-en": _recordings_link(root),
    }
