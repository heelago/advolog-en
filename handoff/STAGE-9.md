# Stage 9: images and the share card

**Done**
- New `docs/sample.html`: the sample page as real text, one US Letter sheet. Home shows its picture and links to it. It is in the sitemap. Its title and description were written here, because the copy has none.
- `docs/img/prep-sheet-en.png` is a picture of `.letter` on that page.
- New `docs/assets/og-card-en.html` and `docs/assets/og-advolog-en.png`, 1200 by 630. The words and the look follow the copy: warm paper, the figure in the terracotta coat holding one page. The Hebrew card is dark and has no figure.
- Four dashboard pictures in the guides: first screen, connected, a checked update block, cleaned-up text. They show the invented record from `tests/fixtures/record-en/`.
- Deleted: `og-image.png`, `og-advolog-2.png`, `og-card.html`, `prep-sheet-he.png`, and the six Hebrew dashboard pictures. Four of those names now hold the English pictures.
- Camera and editing data is off the three platform pictures. The new pictures have none.

**Small things decided here**
- Two of the six dashboard pictures were not made again. They repeated what the others show.
- The arrangement of the drawings already runs left to right, so none was mirrored.
- `site.css`: screenshots keep their proportions when the page gives their height.
- The Hebrew descriptions are off `marketing/visuals-plan-2026-12-12.md`.

**For later stages**
- The address on the card, `advolog-en.h2eapps.com`, was confirmed on 2026-12-24. If it ever changes, run `tools/set_address.py`, then make the card picture again: open `docs/assets/og-card-en.html` through a local server at 1200 by 630 and save `.card` as `og-advolog-en.png`. No check reads the words in a picture.
- If the framing line or the allergy line changes, change `sample.html` and `how.html`, then make `prep-sheet-en.png` again (816 px wide, double density, no shadow).
- Stage 13: the dashboard pictures were made in a headless browser with a stand-in folder. The real folder picker is still not opened, so the status line in the guides stays as it is.
- Stage 13: the dashboard's "Open questions" panel also lists and counts answered questions. It shows in the picture. Decide whether that is wanted.

**Looked at, no Hebrew letter in any picture**
- `docs/img/`: `chatgpt-data-controls`, `chatgpt-memory-settings`, `claude-create-project`, `dashboard-board`, `dashboard-gate`, `dashboard-scrub`, `dashboard-sync`, `prep-sheet-en`
- `docs/assets/`: `og-advolog-en`, `apple-touch-icon`, `favicon-32`, and the drawings in `home-art.svg` and `guide-art.svg`

**Checked** All thirteen pages at 390 px and 1280 px: no sideways scroll, no script errors, no missing picture. `sample.html` and `doctors.html` print to one page each, 612 by 792 points.

**Check output, last lines**

```
check.py: ok
flow_states: ok
dash_check.mjs: ok, 13 checks
```
