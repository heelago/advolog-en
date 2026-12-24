# Stage 6: the dashboard

**Done**
- `package/dashboard.html` is in English, left to right. It writes the headings, targets and allergy forms of `records.md`, and dates as `YYYY-MM-DD`. Colors, layout and the no-network line are as they were.
- It reads the old Hebrew headings through one marked alias block, the only Hebrew left in it. `check_no_hebrew` exempts that exact block and nothing else, also in the generated copies. Both files are off `HEBREW_PENDING`.
- Targets accept close variants (`Meds`, `Open questions`, `Symptom log` and others). A line that starts with a target and can't be read is shown, not dropped.
- Text cleanup is rewritten for US identifiers. The Medicare number format was read at cms.gov on 2026-12-24 (cms.gov/medicare/new-medicare-card/understanding-the-mbi-with-format.pdf), so its shape is detected as well as its label.
- New `package/setup/dashboard-guide.md`, `tests/fixtures/record-en/` and `tools/dash_check.mjs`.

**Changed in behavior**
- Allergy strip: anything it can't read as "not recorded" or "none" shows as a listed allergy. If the line says "not recorded" but the record mentions an allergy elsewhere, it says to check the file.
- An allergy value that was in the field before is still not restored from a block, but the dashboard now says so. It used to say "already in the records".
- Saving `my-record.md` keeps lines and headings that belong to none of the seven parts. They used to be lost on the first save.
- Overlapping marks in the text cleanup are joined, so no part of an identifier is left showing.

**Looked at**
- Opened in a headless browser on Linux with the invented record in a stand-in folder: the seven files, the single file, an empty folder, a block with seven targets, text cleanup, 1280 px and 390 px. The real folder picker was not used, so the guide says "Opened on a computer: not yet" until stage 13.

**For later stages**
- If a record heading or target changes, change it in `FILE_TO_SECTION`, `ABOUT` or `NAMES` in the dashboard. `dash_check.mjs` fails until it matches `records.md` and `report-templates.md`.
- Stage 7: take the Guides page's dashboard section from the new guide. Tab names are now "Redact an image" and "Clean up text". `docs/censor.html` still writes day-month-year in its file name.
- The package now builds into 25 parts, counting stage 3.
- `node tools/dash_check.mjs` is separate from `check.py`, which needs only Python.

**Check output, last lines**

```
dash_check.mjs: ok, 13 checks
pending: 13 generated file(s) copy Hebrew from the files above
pending: 11 file(s) still give Israeli urgent numbers
check.py: ok
```
