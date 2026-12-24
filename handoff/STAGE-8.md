# Stage 8: Examples

**Done**
- `gallery-data.js`: 38 cases in 14 situations. Whole cases, corrected lines and labels are as the copy gives them. Lines the copy doesn't list changed only by its rules for every case. Ids of kept cases are the same, so `gallery.html#caregiving-02` still works from Home.
- New cases: `cost-01`, `telehealth-01`, `caregiving-04`. The refusal stays last in its situation.
- `gallery.html`: page text, title, description and credits. The three Israeli credits are in one line under the lists. One credit is left out (plan, default 8).
- On a phone the page opens on the situations. Cards show after a tap, a search or "Show all". A link to one card opens its situation. On a wide screen all the cards show, as before.
- `check_gallery`: 38 cases, 14 situations, and a known country on every case that has one.

**Small things decided here**
- `"country": "US"` is on nine cases: the four insurance ones, `letters-docs-01`, `new-doctor-02`, `caregiving-04`, `test-results-01` (portal release) and `meds-04` (FDA label). The label sits beside the situation name.
- One interface line is new, because the copy had none for the closed phone view: "Pick a situation above to see its examples."
- Kept from the old page: the "What you can ask for" heading, the credits intro and the link to the full list on Home (`index.html#wont`).
- Curly quotes in the data are now straight, so search finds "doesn't" however it is typed.
- Headings on this page had no space under them because a general rule won over the page's own. Fixed for this page only.

**Compared**
- The claims in the US cases were read against `us-system.md`, sections 2, 3, 5, 6, 7, 8 and 9. None goes beyond it.
- US prompts against the phrase table, with this script. It prints every prompt that is missing:

```
python3 -c "
import json
d=json.loads(open('docs/assets/gallery-data.js').read().split('=',1)[1].strip().rstrip(';'))
t=open('package/prompts/gallery.md').read()
[print(c['id'],p) for c in d['cases'] if c.get('country') for p in c['prompts'] if p not in t]"
```

Result: all 19 US prompts are in the table, letter for letter. Change one, and the same row changes there.

**Looked at** at 390 px and 1280 px in a headless browser: no sideways scroll, no script errors. Filter, search, clear and links to a card were used once at each width.

**For later stages**
- Stage 7: the header, the footer with its urgent numbers and the share image tags are as they were, so `docs/gallery.html` is still on `COUNTRY_PENDING`. The redaction link points to `censor.html` until that page is renamed. Keep `id="wont"` on Home, or change the link here.

**Check output, last line**

```
check.py: ok
```
