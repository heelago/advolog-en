# Stage 7: site pages

## 7A. Home, How it's built, Why, Privacy, About, For doctors

**Done**
- The six pages are written from the copy. `how.html` and `about.html` are new. Same palette, type and layout as before, left to right.
- One header (seven links, `Hebrew`, larger text; a Menu under 1000 px) and one footer on all twelve pages. `COUNTRY_PENDING` is empty.
- Crisis numbers come from `country_us.py` as phone links. New regions: `facts:us-limit`, `facts:us-checked` (dates from `us-system.md`) and `facts:edition-version`.
- Why: four figures, each with `data-stat`. The five old rows left `sources.md`, and the rule about D33 left `check.py`.
- New `check_head_tags`. `HEAD_PENDING` lists the five pages 7B writes.
- Print on Letter: `doctors.html` is one page with no header or footer.

**Small things decided here**
- HIPAA: the short wording from the plan. The HHS page could not be opened in a browser. The reader gave the sentence as the copy has it, so the longer text can go in after one look.
- Privacy settings: only rows reread on 2026-12-24. The ChatGPT memory, project, Health and Dot pages would not open, so project-only memory and the personal agent part are left out. The guides still have them.
- The wait figure links AMN's PDF. The bars repeat numbers from the text and are hidden from screen readers.
- Film slots are `hidden`, with their text in place, so nobody is told about a film that isn't there. Stage 12 fills `<!-- film:NAME -->` and removes `hidden`. Names: film3 and film2 (Home), film1 (Why), film4 and tools (How it's built), `film:all` (About).

**Touched outside the list**
- `start.html`: the instructions block and the starter prompt moved from Home into "More", as `#package` and `#starter`, words unchanged. Four switch regions moved too, two of them inside the hidden div.
- `field-guide.css`, `navigation.js`, header and footer of the other pages, share image tags of `gallery.html`.

**For later stages**
- Stage 9: `og-advolog-en.png` does not exist yet and every finished page names it. The sample picture on Home is still the old one, with British dates.
- Stage 13: How it's built says "The date is beside each one" about US facts. Phone numbers in the footer have no date beside them; About has the overall date. Read that line again.
- About has five marked slots. `--release` fails until they are filled or cut.

**Looked at** all twelve pages at 390 px and 1280 px: no sideways scroll, no script errors. The menu opens and closes with the keyboard at 340 px. `flow_states.py`: all seven states pass.

**Check output, last line**

```
check.py: ok
```

## 7B. Start, Setup guides, Personal agent, Start with a form, Redaction tool

**Done**
- `start.html` is written from the copy: plain chat first, agent second. The instructions and starter blocks have their final place (`#package`, `#starter`).
- `guides.html` and `agents.html` are shorter and follow `package/setup/`. Forward steps instead of arrows, dates with the month as a word, nothing about Israel. The dashboard section is `dashboard-guide.md` as HTML.
- The unsourced Grok Bot "no less safe" sentence is off `agents.html`. It was already off `privacy.html`. No page has it now.
- `form.html`: no language question. `redact.html` replaces the old page, and its file names and dates changed too. The old word is gone from `docs/` and `package/dashboard.html`.
- `HEAD_PENDING` is empty. The sitemap lists twelve pages. `robots.txt` needed no change.

**FROZEN: the first screen of Start.** From the header to the end of step 2, with the button and its "Copied" state. Film 3's phone shot is captured from it, and a change here means rendering that shot again.

| Part | Exact text |
|---|---|
| Header, 390 px | `Advolog` · `Hebrew` · `Aa` · `Menu` |
| Page heading | `Get started` |
| Lead | `Advolog is a set of instructions and files for the AI chat you already use. In a new chat it takes three steps.` |
| Link under it | `Which chat do you use?` |
| Step label | `Step 1` |
| Heading | `Copy the text for your assistant` |
| Paragraph | `The text is written for your assistant. It tells it how to set things up at a calm pace.` |
| Button, before and after | `Copy`, then `Copied` for 2.2 seconds |
| Toggle | `Show text` |
| Step label | `Step 2` |
| Heading | `Paste it into a new chat` |
| Paragraph | `Claude or ChatGPT, in the account you already have. If your screen looks different, your screen decides.` |
| Toast, bottom left | `Copied to clipboard` |

For the capture script: the page has more than one button that starts with `Copy`. Take the first, `button[data-copy="#installEn"]`. At 390 px the page links are behind `Menu`, not in a row.

**Small things decided here**
- `setup_flow.py`: `flow-start-questions-en` and `express-start` now hold the words of step 3 and "After you say yes". `flow-get-intro` and `privacy-start` are removed, because no page uses them. The recording slots moved from Start to the guides.
- Project steps, screen dates and memory details left Start. They are in the guides.
- "Copy blocked" in `site.js` lost its dash.

**For later stages**
- Stage 9: the guides have no dashboard pictures. The three platform pictures stay, with their alt text.
- Stage 12: the slot on Start is `film:short2`, below the three steps.
- Stage 13: `guides.html#dashboard` says the dashboard hasn't been opened with a real folder yet. Change it together with `dashboard-guide.md` and `support-matrix.md`.
- If a line in `package/setup/` changes, read the same line in `guides.html` and `agents.html`. They are written by hand.

**Looked at** all twelve pages at 390 px and 1280 px in a headless browser: no sideways scroll, no script errors, no left arrows. The copy buttons on Start, the form's block and one redacted image were used once at each width.

**Not done** No conversation was run and no setup was walked.

**Check output, last lines**

```
check.py: ok
flow_states: ok
dash_check.mjs: ok, 13 checks
```
