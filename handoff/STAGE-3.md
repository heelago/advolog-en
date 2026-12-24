# Stage 3: the country layer

**Done**
- New `package/references/us-system.md`, sections 0 to 12. `israel-system.md` is gone and nothing links to it.
- New `marketing/us-facts-ledger.md`: one row for each fact used, with page, quote, read date and the date of the copy that was read.
- New `tools/country_us.py`. `build.py` writes its strings into `facts:us-crisis` (long text), `facts:us-footer` (short line), `facts:outside-us`, `facts:us-identifiers` and `facts:us-records`. No page has the markers yet (stage 7).
- `check.py`: new `check_country`. Review reminders read ISO dates.
- `marketing/sources.md`: rows D27 and D28 reread, new D36 (caregivers), D37 (waits), D38 (record time).
- The issue form is now `us-system-update.md`.

**How the pages were read**
- With a page reader, not a browser: this session's network can't reach the sites. The reader often returns a saved copy. The ledger gives each copy's date. The oldest dated ones are the records rule text, 2026-10-16, and Poison Help, 2026-10-26.
- N2, the HHS quote on the Privacy page, came back cut short. Look at it in a browser before stage 7 uses it, or use the short wording in the plan.

**Facts that changed against the notes**
- F33: some states may ask a person to repay Medicaid benefits kept during an appeal. Added.
- F34: the Medicare page speaks of a representative for a complaint. "Or appeal" was dropped.
- F14b: the authorization form is about records that aren't electronic.
- F44: DailyMed opened, so it is named.
- N1 is new: prior authorization isn't a promise to pay.
- D37: AMN's landing page has only the 31 days. The Why page should link the PDF for 36.5 and 24.3.

**Touched outside the stage's list**
- The file name only, in `paperwork`, `research` and `CONTRIBUTING.md`. The sentences around it in the two skills still speak of Israel (stage 4, stage 10).
- `platform-facts.md`: one date, now 2027-01-11, so the reminder can read it.

**For later stages**
- `COUNTRY_PENDING` in `check.py` lists the files that still give Israeli urgent numbers. Stage 5 removes the starter, stage 7 the pages, stage 10 `README.md`, `CONTRIBUTING.md` and `marketing/copy.md`. `--release` needs it empty.
- Five old rows stay in `sources.md` because the current Why page cites them. `check_why` fails without them. Remove them in stage 7.
- `facts:us-records` is plain text. The bold on "Up to 30 days." has to come from the page.

**Check output, last lines**

```
pending: 11 file(s) still give Israeli urgent numbers
check.py: ok
```
