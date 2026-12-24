# Stage 13: the read-through

Every page was read as text and as screenshots at 390 px and 1280 px in a headless browser. The machine searches were run on `docs/`, `package/` and the root files. The Mac part was done on Dec 24, 2026 and is at the end of this note. What still needs a person, a phone or the live site is listed there. No conversation with a model and no setup walk was run.

**Fixed**
- Dashboard: "Open questions" listed and counted answered ones. It now leaves out what sits under "Answered" or "Set aside", in the panel and in the context block. A heading it can't read hides nothing, and a question just added shows. New check in `dash_check.mjs`, and `docs/img/dashboard-board.png` was made again.
- Home and How it's built said a date stands beside every fact. The phone numbers have none. The sentences now point to where the dates are.
- Recommended Claude model: Opus 5.6 came out on Dec 21, 2026, so it replaces Opus 5.5 in `platform-facts.md` (new row C14, three sources) and in the generated line.
- On a phone, footer links are 40 px high (they were 24), and the redaction tool's file button is 44 px.
- Changelog: the films and the sample page were missing. `marketing/promo/README.md` said there was no video.
- `marketing/visuals-plan-2026-12-12.md` now says that it is the Hebrew edition's list. Its date is written with the month as a word.
- Long dashes are out of `site.css` and `site.js`. The sign on an open question is a real minus.

**Machine searches**

| Search | Result |
|---|---|
| Hebrew letters | Only the dashboard's alias block |
| 101, 1201, ERAN, Sahar | Only coordinates in drawings |
| Day.month dates | One, in the visuals plan, fixed |
| she, her | Every hit is a person |
| Long dashes | Only in site code, fixed |
| Israeli terms | Sentences and credits about the Hebrew edition, "basket" in a film description, and the visuals plan |
| British words | "colour" in two code comments. "medicine" only as the field, a library's name, or instruction text |
| private, safe, secure, HIPAA | No claim about Advolog |
| tested, verified, tried | Each is true here, or is about the Hebrew edition and says so |
| unpaid, national, a dollar fee | Nothing wrong. "national" is only in "not a national average" |
| Stock phrases | Nothing |
| Unfilled slots | None. The dashboard row in `support-matrix.md` was filled in the Mac part |
| The Hebrew edition's address | Only as a link to that edition |

**The questions**

| # | Answer |
|---|---|
| 1 | Pass for the page heads: title, description and the 1200 by 630 image on all 13 pages. Open: the real card, needs the live site and a message app |
| 2, 3 | Pass |
| 4, 20 | Pass on still frames of all seven films, one every second and a half: captions, no Hebrew, the right address, Film 1's source line, Film 2's "family caregivers", Film 4 before then after. Nothing loads or plays before a tap. On the Mac all seven play to the end in Chrome without an error. Open: a person watching them, and a real phone |
| 5, 6 | Pass |
| 7 | Pass for the text and the phone links. Open: tapping 988, needs a real phone |
| 8 | Fixed, see above |
| 9 to 15 | Pass. Copy says "Copied". All 19 US prompts match the phrase table |
| 16 | Fixed, see above. No dead internal link, no sideways scroll. Open: tapping through on a real phone |
| 17 | Pass on Home and Start: order, visible focus on links and buttons, the menu with Enter and Escape, Copy with Enter, film play and pause with Space. The focus ring shows on the film player |
| 18 | Pass for the page code: language, one `h1`, heading order, image text, film descriptions. Open: VoiceOver, needs a person at the Mac |
| 19 | Fixed, see the Mac part. One Letter page each in Chrome and in Safari's engine, no nav or footer. Not opened: the print dialog itself |
| 21, 22 | Pass |
| 23 | Pass for reading a real folder in Chrome on the Mac, and one bug fixed, see the Mac part. Open: saving to a real folder, needs a click |
| 24 | Pass for the README's text. No Hebrew file, except fonts with "hebrew" in their names. Open: the page on GitHub, and its links once the site is live |
| 25 | Pass. Commits and pull request texts since the copy hold nothing personal |
| 26 | Open, needs the live site |
| 27 | Pass |

**Small things decided here**
- "Deferred" questions still show as open, because they still wait for an answer.
- The sample page's title keeps the copy's dots, though the template uses commas.
- About says "ai" in lowercase once. That text is settled, so it stays.
- Unused Hebrew font files stay. The browser doesn't load them, and the main font's own name has "Hebrew" in it.
- The longer HIPAA text stays out until someone reads the HHS page in a browser.
- The first screen of Start at 390 px is identical, pixel for pixel, to the one before this stage.

## The Mac part, Dec 24, 2026

Chrome 159 on a Mac, driven by a script in a separate empty profile, mostly without a window. The site was served on 127.0.0.1 only. The record was a copy of `tests/fixtures/record-en/`.

**Fixed**
- Sample page: in Safari's engine the last line ran onto a second sheet. The print layout is now shorter than the sheet. It fits on one page in both engines, on Letter and A4, at five margin settings.
- Dashboard: after a save that failed, trying the item again said "Already in the records" and dropped it, though the file never got it. The item now stays and the second try saves it. `dash_check.mjs` has two new checks for this.

**Looked at**
- All 13 pages at 1280 px and 390 px: no script error, no missing file, no sideways scroll, no request to another host.
- For doctors: one page in both engines, no change needed.
- Dashboard, opened as a file, with the folder dropped onto it: the seven files and the single file both show, the allergy strip is red with "penicillin", the `reports` folder is listed, an update block gives seven items and one unreadable line, and the text cleanup marks the planted identifiers. No network request.
- What was a stand-in: Chrome's question about editing the folder was skipped, so saving went to memory and not to the disk. The clipboard was a stand-in too, to leave the Mac's own alone.

**Still open, and what each takes**
- Saving to a real folder: a person clicks "Choose the folder", picks a copy of the invented record, and allows editing. About two minutes. Then change the dashboard's status in `package/setup/support-matrix.md`, `package/setup/dashboard-guide.md` and `docs/guides.html#dashboard` together, and rebuild.
- VoiceOver on Home and one film: it speaks for the whole Mac, so a person turns it on.
- A real phone: tapping 988, the menu and buttons, the films. The preview stayed on this Mac, so this waits for the live site or for a yes to open it to the home Wi-Fi.
- The link preview and the live links: release day.

**Worth knowing**
- The dashboard reads the files when it connects. If a file changes elsewhere while it is open, the next save from the dashboard writes over that change. Not changed here.
- The Hebrew dashboard at `821bfb2` has the same save code, so it should have the same failed-save bug. It was read, not run, and nothing there was changed.

**Check output, last lines**

```
check.py: ok
flow_states: ok
dash_check.mjs: ok, 16 checks
```

`check.py --release` now stops on one thing, as expected: this folder.
