# Stage 2: the fixed lines and the core

**Done**
- `core.md`: the sixteen replacements, applied exactly. 6,967 characters, and the SHA-256 is the one the plan gives. Section 10 differs from the Hebrew core in wall 6 only.
- `records.md`, `report-templates.md` and `voice-canon.md` are in English. The seven dashboard targets are listed in `records.md`.
- Six skills: strings only, plus one standing question in `prep` about authorization and referral. It points to `references/us-system.md`, which stage 3 writes.
- `CLAUDE.md` and `AGENTS.md`: the references line, and the three screen dates with the month as a word.
- `check.py`: fixed strings are held in the templates, `records.md` and the core. New `check_walls_upstream`. Ten files left `HEBREW_PENDING`. The special case for a page that embeds a Hebrew core is gone.
- All fixed lines are on one page: `handoff/verbatim-lines.md`.

**Status and limits**
- The lines were approved as a set on 2026-12-24, after this stage was merged. A changed line has to change in every file that holds it, and in `check.py`. In the core there are 33 characters of room.
- No conversation was run.

**Small things decided here**
- `new`, `chat` and `file` are named in `records.md` as examples of the one word after the date. The dashboard writes them (stage 6).
- `records.md` says that a file started in the Hebrew edition still reads and keeps its titles.
- The voice canon adds short instructions around the six moments, among them: name the place where something was really saved.
- The three universal questions match the wording of the Ask Me 3 poster title at ihi.org, seen in a search result on 2026-12-24. Stage 3 still opens the page for the ledger.

**For later stages**
- Stage 3: the core, `prep`, `CLAUDE.md` and `AGENTS.md` already speak of the US reference file. Until it exists the package still ships `israel-system.md`, so stage 3 comes next.
- Stage 4: `bridge`, `research` and `paperwork` still hold Hebrew.
- Stage 6: titles, targets, allergy forms and the date line must match `records.md` letter for letter.
- Stage 7: the sample update block on Guides already matches the targets and first line. The text under it says "intake box" where the target is `Inbox`.

**Check output, last lines**

```
pending: 28 generated file(s) copy Hebrew from the files above
check.py: ok
```
