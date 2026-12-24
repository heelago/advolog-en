#!/usr/bin/env python3
"""Move this edition to another address. Plain Python, no dependencies.

    python3 tools/set_address.py OLD NEW

OLD and NEW are two site hosts, or two GitHub repositories as owner/name:

    python3 tools/set_address.py old.example.org new.example.org
    python3 tools/set_address.py owner/old-name owner/new-name

It rewrites every literal in the source files and the value in
tools/edition.py. A bare link to the Hebrew edition stays as it is.
Then run tools/build.py and tools/check.py.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

import edition  # noqa: E402

FOLDERS = ("package", "docs", "tools", ".github", "marketing")
SUFFIXES = {".md", ".html", ".js", ".mjs", ".css", ".json", ".xml", ".txt", ".svg", ".py", ".yml", ".yaml"}

HOST = re.compile(r"(?:[a-z0-9-]+\.)+[a-z]{2,}")
SLUG = re.compile(r"[A-Za-z0-9-]+/[A-Za-z0-9._-]+")


def address_files() -> list[Path]:
    """Every text file that may hold an address, except tools/edition.py."""
    found = [p for p in ROOT.iterdir() if p.is_file()]
    for folder in FOLDERS:
        found += [p for p in (ROOT / folder).rglob("*") if p.is_file()]
    return sorted(
        p for p in found
        if (p.suffix.lower() in SUFFIXES or p.name == "CNAME")
        and "__pycache__" not in p.parts
        and p != ROOT / "tools" / "edition.py"
    )


def rewrite(rel: str, text: str, old: str, new: str) -> str:
    if "/" in old:
        pattern = re.compile(r"(?<=\.com/)" + re.escape(old) + r"(?![\w-])")
        upstream = edition.UPSTREAM["repo"]
    else:
        pattern = re.compile(r"(?<![\w.@-])" + re.escape(old) + r"(?![\w-]|\.\w)")
        upstream = edition.UPSTREAM["site"]

    def swap(m: re.Match) -> str:
        if old == upstream and edition.is_upstream_link(rel, text, m.end()):
            return m.group(0)
        return new

    return pattern.sub(swap, text)


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print(__doc__)
        return 2
    old, new = argv
    if HOST.fullmatch(old) and HOST.fullmatch(new):
        name = "SITE_HOST"
    elif SLUG.fullmatch(old) and SLUG.fullmatch(new):
        name = "REPO_SLUG"
    else:
        print("OLD and NEW must be two hosts, or two repositories as owner/name")
        return 2
    changed = 0
    for path in address_files():
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8")
        updated = rewrite(rel, text, old, new)
        if updated != text:
            path.write_text(updated, encoding="utf-8")
            changed += 1
            print(rel)
    values = ROOT / "tools" / "edition.py"
    text = values.read_text(encoding="utf-8")
    updated = re.sub(rf'^{name} = ".*"$', f'{name} = "{new}"', text, flags=re.M)
    if updated != text:
        values.write_text(updated, encoding="utf-8")
        print("tools/edition.py")
    print(f"{changed} file(s) rewritten. Now run tools/build.py and tools/check.py.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
