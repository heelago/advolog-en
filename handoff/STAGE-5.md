# Stage 5: prompts, starter, setup guides, platform facts

**Done**
- Setup text: US identifiers, dates with the month as a word. **9,767 of 10,000 characters** in the default state. The other three states are 9,287, 8,979 and 8,515. The test draft with a commit id also fits.
- Starter: 911, 988 and the outside-the-US rule. Medications and drug allergies are now separate questions, as in `prep`. **5,002 characters** in the block, 5,096 in the file.
- `platform-facts.md`: dates converted, and C10 (Duet), G11 (custom GPTs) and G13 (Health in ChatGPT) read again. New row C13 on Claude's health features.
- Guides: US identifiers, and a short note on the health features a US reader may meet.
- `support-matrix.md` is new. `WHATS_NEW` and the switched setup copy are changed.
- `check.py`: the setup text must keep the Social Security and member ID wording. `platform-facts.md` left `HEBREW_PENDING` and the starter left `COUNTRY_PENDING`.

**Cut from the setup text to fit**, in the plan's order
- The sentence about the Nov 23, 2026 path in step b. It is still in `setup-claude.md` and `agents.md`.
- The words about a download in a hidden menu.

**How the vendor pages were read**
- With a page reader, not a browser. The two OpenAI Health pages were copies saved Dec 20, 2026, and the HealthEx page one saved Nov 14, 2026.
- OpenAI's Health help page and release notes did not open. Facts from them keep their November dates.
- G11 is a schedule. Whether custom GPTs stopped on Dec 11 was not checked.

**Small things decided here**
- The sentence saying Grok Bot is "no less safe" is gone from `agents.md` and `setup-grok.md`. It had no source.
- "Your screen decides" replaces "your screen wins" in the guides.

**For later stages**
- Stage 7: `docs/agents.html`, `guides.html`, `privacy.html` and `why.html` still say Health isn't available in Israel, and use day.month dates. Use the wording in `setup-chatgpt.md` and `setup-claude.md`. The Grok Bot "no less safe" sentence is still in `agents.html` and `privacy.html`.
- Stage 13: fill the `[BUILDER: ...]` dashboard row in `support-matrix.md`. `--release` fails until then.

**Not done**
- No conversation was run and no setup was walked.

**Check output, last lines**

```
pending: .github/ISSUE_TEMPLATE/new-path-proposal.md has Hebrew on 10 line(s)
pending: CHANGELOG.md has Hebrew on 50 line(s)
pending: CONTRIBUTING.md has Hebrew on 31 line(s)
pending: 10 file(s) still give Israeli urgent numbers
check.py: ok
flow_states: ok
```
