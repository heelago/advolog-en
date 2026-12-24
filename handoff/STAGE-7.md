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
- `start.html`: the instructions block and the starter prompt moved from Home into "More", as `#package` and `#starter`, words unchanged. Four switch regions moved too, two of them inside the hidden div. 7B decides their place and words.
- `field-guide.css`, `navigation.js`, header and footer of the other pages, share image tags of `gallery.html`.

**For later stages**
- 7B: rename `censor.html` (linked from every footer, Privacy, Examples), and empty `HEAD_PENDING`.
- Stage 9: `og-advolog-en.png` does not exist yet and every finished page names it. The sample picture on Home is still the old one, with British dates.
- Stage 13: How it's built says "The date is beside each one" about US facts. Phone numbers in the footer have no date beside them; About has the overall date. Read that line again.
- About has five marked slots. `--release` fails until they are filled or cut.

**Looked at** all twelve pages at 390 px and 1280 px: no sideways scroll, no script errors. The menu opens and closes with the keyboard at 340 px. `flow_states.py`: all seven states pass.

**Check output, last line**

```
check.py: ok
```
