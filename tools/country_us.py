"""The country lines of this edition: urgent numbers, identifiers, records.

Plain Python, no dependencies. tools/build.py writes these strings into every
<!-- facts:us-... --> region. Rules and their sources are in
package/references/us-system.md. tools/check.py holds the numbers here, there,
in the core and in the starter together.
"""

from __future__ import annotations

EMERGENCY = "911"
LIFELINE = "988"
POISON_HELP = "1-800-222-1222"

COUNTRY = {
    "label": "United States",
    "crisis_short": (
        f"In the US: emergency {EMERGENCY} \u00b7 Suicide & Crisis Lifeline, "
        f"call or text {LIFELINE} \u00b7 Poison Help {POISON_HELP}"
    ),
    "outside": "These are US numbers. Anywhere else, call your local emergency number.",
    "crisis_long": (
        f"If you or someone near you is in immediate danger, call {EMERGENCY}. "
        f"To talk to someone now, call or text {LIFELINE}, the Suicide & Crisis Lifeline. "
        "It's free and answers at any hour. "
        "These are US numbers. Anywhere else, call your local emergency number."
    ),
    "limit": f"In the US, {EMERGENCY} and {LIFELINE}.",
    "identifiers": (
        "Before you upload a document, crop or cover the name, date of birth, "
        "Social Security number, Medicare or insurance member ID, and any account "
        "or record number. Your assistant doesn't need them."
    ),
    "records": (
        "Up to 30 days. That is how long a health care provider can take to deliver "
        "your health record after you ask for it, and each hospital system, clinic "
        "and lab keeps its own."
    ),
}

# Region name on a page -> its text.
REGIONS = {
    "us-crisis": COUNTRY["crisis_long"],
    "us-footer": COUNTRY["crisis_short"],
    "outside-us": COUNTRY["outside"],
    "us-limit": COUNTRY["limit"],
    "us-identifiers": COUNTRY["identifiers"],
    "us-records": COUNTRY["records"],
}
