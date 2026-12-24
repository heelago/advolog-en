# Stage 1: one language

## 1A. Tools and package files

**Done**
- New `tools/edition.py` (address, repository, release tag `v1.0.0`, Hebrew release it is based on) and `tools/set_address.py`.
- `build.py`, `check.py`, `setup_flow.py` and `flow_states.py` work in one language. `_pair` keeps its two arguments and returns the English text. Token estimate divides by 4. The build now writes 23 parts, and the Questions skill is still part 05.
- Hebrew halves removed from the four prompt and starter files, four guides, the support matrix and `package/README.md`. English sentences are as they were.
- Removed the files the plan lists, and also `docs/download/v2.1.0/`, which the build replaces with `docs/download/v1.0.0/`.
- `README.en.md` is now `README.md`, without its two mentions of a Hebrew text.
- Addresses and the version number changed in `package/`, `tools/` and `README.md`. The plan has later stages do some of these, but `check_addresses` and the release tag need them now.

**Checks removed, and why**
- `check_spans`: it counted Hebrew against English on each page.
- `check_coverage`: it read a migration table that is not carried over.
- Legacy hash in `check_release_paths`, and the list of old tags: there are no old setup prompts here.
- Two-chat test needles and Grok import needles: those files are gone.
- File list in `check_grok_files`: the template is gone. The scan for a template link stays.
- Hebrew review date of `israel-system.md` in `remind_review_dates`: stage 3 replaces the file.

**Checks added**: `check_no_hebrew`, `check_addresses`, `check_upstream_identical` (the unchanged files in plan section 6), and `--release`.

## 1B. Site files

**Done**
- All ten pages, `site.js`, `gallery.js` and `gallery-data.js` hold English only. The pages were cut with a one-off script built on an HTML parser, now deleted. No page has an element with class `he` or `en`.
- Language toggle, stored language choice and visit counter removed. The privacy sentence about the counter stays for stage 7.
- Addresses set to this edition's with `set_address.py`, in the pages, `site.js`, `robots.txt` and `sitemap.xml`.
- Copy buttons use `data-copy="#id"` everywhere. The two-language button scripts are gone.
- Gallery fields are `title`, `when`, `prompts`, `exchange`, `limit`. Openers, labels and interface lines are plain strings. Still 35 cases and 14 situations. The file has no Hebrew left, so it is off the pending list already.

**Touched beyond the 1B list**
- `site.css`, `gallery.css`, `home.css`, `navigation.css`: rules keyed on the old language attribute now use `html[lang="en"]`, and right-to-left rules are gone.
- `check.py`: new gallery field names. `index.html` embeds `core.md`, which is pending, so that one block is skipped while it matches the core word for word. It counts again when the core leaves the list.
- `og-card.html`: words in English. The picture `og-advolog-2.png` was not rendered again and is still Hebrew (stage 9).

**English that changed or was added, because only Hebrew stood there**
- Image descriptions on Home and Guides, the sample update block on Guides, and the search placeholder. The sample block uses the proposed fixed lines, so stage 2 should compare it if those change.
- Social tags repeat each page's own title and description. Guides, Form and the redaction page had no English description, so they use the existing English line from `marketing/copy.md`. Stage 7 replaces all of them.
- Home: one Copy button instead of two. The training opt-out line now comes from the `facts:privacy-home` block, so its date and last words differ slightly. The sentence linking to the transcript folder is gone with the folder.
- Form: the Hebrew choice under "Working language" is gone, so one choice is left. Stage 7 may drop the question.

**Checked**
- Every page compared with the old English view at 1280 px and 390 px: same words apart from the lines above, same layout, no sideways scroll, no script errors.
- One visible difference: on Why, section 4, the two bar labels now show. A style rule hid them behind the bars in the old English view.
- Every copy button, the gallery search and filter, the larger-text button, the form and the redaction download were clicked once in a headless browser.
- `flow_states.py`: all seven states pass.

**For later stages**
- Israeli content, day.month dates, "she" and backward arrows are as they were. So is the question "Why is the interface Hebrew but the engine English?" on Home, and "ask for Hebrew" on Start (stage 7).
- Dashboard pictures and the share card still show Hebrew (stage 9). Hebrew font files are still in `docs/assets/fonts/`.
- Nine skills are pending, not six: the six "edit (strings)" ones plus `bridge`, `paperwork` and `research`.
- Stage 2: the fixed lines, the seven record titles and the two voice phrases are in `check.py` in their proposed English. Each check starts when its file leaves `HEBREW_PENDING`. Until then nothing guards the Hebrew forms.
- Generated copies of pending files hold Hebrew too. They print one `pending:` line and count again once no `package/` file is pending.
- Stage 5: `setup-claude.md` still says "The Hebrew block is the first button on the site." The support matrix still describes 2.1.0. The setup block is 9,758 of 10,000 characters.
- `marketing/` still has Hebrew. The plan does not put it in the Hebrew scan.

**Check output, last lines**

```
pending: 38 generated file(s) copy Hebrew from the files above
check.py: ok
```
