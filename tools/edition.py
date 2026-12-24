"""The values that belong to this edition. Plain Python, no dependencies.

Source files hold the literal address, because the package ships as plain
files. To move the address, run tools/set_address.py. It rewrites every
literal and the value here. tools/check.py fails on any other address.
"""

from __future__ import annotations

import re

# The site's host, with no scheme and no slash.
SITE_HOST = "advolog-en.h2eapps.com"

# The GitHub repository. It is part of every setup text a person copies.
REPO_SLUG = "heelago/advolog-en"

# Candidate target. Creating the tag is a separate release action.
RELEASE_REF = "v1.0.0"

# The Hebrew edition this one is adapted from. UPSTREAM.md says the same.
UPSTREAM = {
    "site": "advolog.h2eapps.com",
    "repo": "heelago/Advolog",
    "tag": "v2.1.0",
    "commit": "821bfb2",
}

# True only after the address above is final. check.py --release needs it.
ADDRESS_CONFIRMED = False

# Where a page may link to the Hebrew edition's front page or repository.
UPSTREAM_LINK_FILES = re.compile(r"docs/[^/]+\.html|(?:README|CONTRIBUTING|CHANGELOG|UPSTREAM)\.md")


def is_upstream_link(rel: str, text: str, end: int) -> bool:
    """True for a bare link to the Hebrew edition, in a file that may hold one.

    A longer address, with a path after it, is a leftover and not such a link.
    """
    return bool(UPSTREAM_LINK_FILES.fullmatch(rel)) and text[end:end + 1] != "/"
