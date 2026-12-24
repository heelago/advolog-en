#!/usr/bin/env python3
"""Run the build and the check in every setup-flow switch state. Plain Python.

    python3 tools/flow_states.py

Each state runs in a temporary copy of the repository, so this tree is never
edited. A state passes when the build succeeds and check.py prints
"check.py: ok".
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# name, setup_flow.py overrides, dummy recordings
STATES = [
    ("default", {}, False),
    ("express-lane off", {"EXPRESS_LANE": "False"}, False),
    ("privacy-menu off", {"PRIVACY_MENU": "False"}, False),
    ("recordings off", {"RECORDINGS": "False"}, False),
    (
        "recordings on, with media and a date",
        {"RECORDED_ON": '{"claude": "Dec 6, 2026", "chatgpt": "Dec 6, 2026"}'},
        True,
    ),
    (
        "all three off",
        {"EXPRESS_LANE": "False", "PRIVACY_MENU": "False", "RECORDINGS": "False"},
        False,
    ),
    ("start buttons on, candidate", {"START_BUTTONS": '("claude", "chatgpt")'}, False),
]


def set_assignment(path: Path, name: str, value: str) -> None:
    text = path.read_text(encoding="utf-8")
    pattern = re.compile(rf"^{name}(: [^=]+)? = .*$", re.M)
    if len(pattern.findall(text)) != 1:
        raise SystemExit(f"{path.name}: expected one assignment to {name}")
    text = pattern.sub(lambda m: f"{name}{m.group(1) or ''} = {value}", text)
    path.write_text(text, encoding="utf-8")


def run_state(name: str, overrides: dict, media: bool) -> tuple[bool, str]:
    with tempfile.TemporaryDirectory(prefix="advolog-flow-") as tmp:
        work = Path(tmp) / "repo"
        shutil.copytree(ROOT, work, ignore=shutil.ignore_patterns(".git", "__pycache__", "*.pyc"))
        for key, value in overrides.items():
            set_assignment(work / "tools" / "setup_flow.py", key, value)
        if media:
            (work / "docs" / "media").mkdir(parents=True, exist_ok=True)
            for product in ("claude", "chatgpt"):
                (work / "docs" / "media" / f"setup-{product}.mp4").write_bytes(b"dummy")
                (work / "docs" / "media" / f"setup-{product}.png").write_bytes(b"dummy")
        build = subprocess.run([sys.executable, "tools/build.py"], cwd=work, capture_output=True, text=True)
        if build.returncode != 0:
            return False, "build failed: " + (build.stderr or build.stdout).strip().splitlines()[-1]
        check = subprocess.run([sys.executable, "tools/check.py"], cwd=work, capture_output=True, text=True)
        out = (check.stdout + check.stderr).strip()
        if check.returncode == 0 and "check.py: ok" in out:
            return True, "build ok, check.py: ok"
        lines = [line for line in out.splitlines() if line.strip()]
        return False, "check failed: " + " | ".join(lines[:4])


def main() -> int:
    wrong = 0
    for name, overrides, media in STATES:
        passed, detail = run_state(name, overrides, media)
        if not passed:
            wrong += 1
        print(f"{'PASS' if passed else 'FAIL'}  {name}: {detail}")
    print("flow_states: ok" if not wrong else f"flow_states: {wrong} state(s) failed")
    return 1 if wrong else 0


if __name__ == "__main__":
    sys.exit(main())
