# Stage 13: the read-through, cloud part

Every page was read as text and as screenshots at 390 px and 1280 px in a headless browser. The machine searches were run on `docs/`, `package/` and the root files. The Mac part is still to do, and so are the release-day checks. No conversation with a model and no setup walk was run.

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
| Unfilled slots | One: the dashboard row in `support-matrix.md`, which waits for the Mac |
| The Hebrew edition's address | Only as a link to that edition |

**The questions**

| # | Answer |
|---|---|
| 1 | Pass for the page heads: title, description and the 1200 by 630 image on all 13 pages. Open: the real card, needs the live site and a message app |
| 2, 3 | Pass |
| 4, 20 | Pass on still frames of all seven films, one every second and a half: captions, no Hebrew, the right address, Film 1's source line, Film 2's "family caregivers", Film 4 before then after. Nothing loads or plays before a tap. Open: watching them start to end, and on a real phone |
| 5, 6 | Pass |
| 7 | Pass for the text and the phone links. Open: tapping 988, needs a real phone |
| 8 | Fixed, see above |
| 9 to 15 | Pass. Copy says "Copied". All 19 US prompts match the phrase table |
| 16 | Fixed, see above. No dead internal link, no sideways scroll. Open: tapping through on a real phone |
| 17 | Pass on Home and Start: order, visible focus on links and buttons, the menu with Enter and Escape, Copy with Enter, film play and pause with Space. Worth a look on the Mac: whether the focus ring shows on the film player |
| 18 | Pass for the page code: language, one `h1`, heading order, image text, film descriptions. Open: VoiceOver, needs the Mac |
| 19 | Pass as PDF: one Letter page each, no nav or footer. Open: the real print dialog, needs the Mac |
| 21, 22 | Pass |
| 23 | Pass in a headless browser with a stand-in folder, and fixed as above. Open: a real folder in desktop Chrome, needs the Mac |
| 24 | Pass for the README's text. No Hebrew file, except fonts with "hebrew" in their names. Open: the page on GitHub, and its links once the site is live |
| 25 | Pass. Commits and pull request texts since the copy hold nothing personal |
| 26 | Open, needs the live site |
| 27 | Pass |

**After the Mac look**, change the dashboard's status in three places together: the row in `package/setup/support-matrix.md`, `package/setup/dashboard-guide.md`, and `docs/guides.html#dashboard`. Then rebuild.

**Small things decided here**
- "Deferred" questions still show as open, because they still wait for an answer.
- The sample page's title keeps the copy's dots, though the template uses commas.
- About says "ai" in lowercase once. That text is settled, so it stays.
- Unused Hebrew font files stay. The browser doesn't load them, and the main font's own name has "Hebrew" in it.
- The longer HIPAA text stays out until someone reads the HHS page in a browser.
- The first screen of Start at 390 px is identical, pixel for pixel, to the one before this stage.

**Check output, last lines**

```
check.py: ok
flow_states: ok
dash_check.mjs: ok, 14 checks
```

`check.py --release` still stops on two things, both expected: the dashboard row and this folder.
