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

**For later stages**
- `docs/*.html` are not changed. `build.py` rewrites their marked blocks each time it runs, so 1B should commit that result with its own changes. Before that build the check shows 76 lines, all under `docs/`.
- 1B: run `set_address.py` twice, from the Hebrew host and repository to this edition's, then build. It also covers `docs/robots.txt`, `docs/sitemap.xml` and `site.js`. `docs/assets/og-card.html` still has Hebrew and is on no pending list, so 1B must clear or list it until stage 9.
- 1B: `check_gallery` now asks only for the English fields, still under their `_en` names.
- 1B: `flow_states.py` fails in all seven states until the pages are done. In each one the only failures name files under `docs/`.
- Stage 2: the fixed lines, the seven record titles and the two voice phrases are in `check.py` in their proposed English. Each check starts when its file leaves `HEBREW_PENDING`. Until then nothing guards the Hebrew forms.
- Nine skills are pending, not six: the six "edit (strings)" ones plus `bridge`, `paperwork` and `research`.
- Generated copies of pending files hold Hebrew too. They print one `pending:` line and count again once no `package/` file is pending.
- Stage 5: `setup-claude.md` still says "The Hebrew block is the first button on the site." The support matrix still describes 2.1.0. The setup block is 9,758 of 10,000 characters.
- `marketing/` still has Hebrew. The plan does not put it in the Hebrew scan.

**Check output after `python3 tools/build.py`**

```
38 check(s) failed:
  - Hebrew in docs/agents.html on 53 line(s), first at line 8
  - Hebrew in docs/assets/gallery.js on 7 line(s), first at line 79
  - Hebrew in docs/assets/og-card.html on 3 line(s), first at line 6
  - Hebrew in docs/assets/site.js on 8 line(s), first at line 34
  - Hebrew in docs/censor.html on 37 line(s), first at line 17
  - Hebrew in docs/doctors.html on 30 line(s), first at line 8
  - Hebrew in docs/form.html on 68 line(s), first at line 19
  - Hebrew in docs/gallery.html on 69 line(s), first at line 8
  - Hebrew in docs/guides.html on 211 line(s), first at line 18
  - Hebrew in docs/index.html on 364 line(s), first at line 9
  - Hebrew in docs/privacy.html on 60 line(s), first at line 8
  - Hebrew in docs/start.html on 156 line(s), first at line 8
  - Hebrew in docs/why.html on 105 line(s), first at line 8
  - address in docs/agents.html is not the one in tools/edition.py: advolog.h2eapps.com (1 time(s))
  - address in docs/agents.html is not the one in tools/edition.py: heelago/Advolog (1 time(s))
  - address in docs/assets/og-card.html is not the one in tools/edition.py: advolog.h2eapps.com (1 time(s))
  - address in docs/assets/site.js is not the one in tools/edition.py: heelago/Advolog (1 time(s))
  - address in docs/censor.html is not the one in tools/edition.py: advolog.h2eapps.com (4 time(s))
  - address in docs/doctors.html is not the one in tools/edition.py: advolog.h2eapps.com (1 time(s))
  - address in docs/form.html is not the one in tools/edition.py: advolog.h2eapps.com (4 time(s))
  - address in docs/gallery.html is not the one in tools/edition.py: advolog.h2eapps.com (4 time(s))
  - address in docs/gallery.html is not the one in tools/edition.py: heelago/Advolog (2 time(s))
  - address in docs/guides.html is not the one in tools/edition.py: advolog.h2eapps.com (4 time(s))
  - address in docs/index.html is not the one in tools/edition.py: advolog.h2eapps.com (4 time(s))
  - address in docs/index.html is not the one in tools/edition.py: heelago/Advolog (6 time(s))
  - address in docs/privacy.html is not the one in tools/edition.py: advolog.h2eapps.com (1 time(s))
  - address in docs/robots.txt is not the one in tools/edition.py: advolog.h2eapps.com (1 time(s))
  - address in docs/sitemap.xml is not the one in tools/edition.py: advolog.h2eapps.com (10 time(s))
  - address in docs/start.html is not the one in tools/edition.py: advolog.h2eapps.com (4 time(s))
  - address in docs/start.html is not the one in tools/edition.py: heelago/Advolog (8 time(s))
  - address in docs/why.html is not the one in tools/edition.py: advolog.h2eapps.com (1 time(s))
  - address in docs/why.html is not the one in tools/edition.py: heelago/Advolog (1 time(s))
  - dead link in docs/index.html: demo-run/transcript-he.md
  - dead link in docs/index.html: demo-run-en/transcript-en.md
  - unknown switch region in docs/index.html: recordings-link-he
  - unknown switch region in docs/index.html: express-faq-he
  - unknown switch region in docs/start.html: flow-start-questions-he
  - unknown switch region in docs/guides.html: express-guides-he
```
