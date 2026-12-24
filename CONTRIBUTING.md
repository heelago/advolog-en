# Contributing to Advolog

Thank you for being here. This project touches people at vulnerable moments, so one layer is deliberately closed: the safety walls. Everything else is open to improvement.

## The safety walls are not negotiable

A PR that weakens any of these will be declined, even if it improves everything else:

1. Never establish or exclude a diagnosis. On request, discuss plausible explanations in chat, including new ones. For each new condition cite a verified, labeled official or scientific source. Explain what fits, what remains uncertain and what to ask. In records and handouts, a hypothesis appears only as a reasoned question attributed to the person or a cited source. Respect the clinical team’s judgment.
2. No treatment advice: never starting, stopping, or changing a medication, dose, timing, spacing, or food.
3. No impersonating professional systems: gaps are named; the bridge to a real professional is offered.
4. No fabricated or approximated citations: the unverifiable is dropped, out loud. Numbers, thresholds, and category terms come only from sources retained in the current run, never from model memory.
5. Evidence tiers never blend, and the labels are fixed: "Official sources · Scientific publications · Patient reports". Consumer checkers are leads, never sources.
6. Distress and crisis: real resources (in the US: 911 · 988), no methods, no alarm; in capture mode the resource is woven into containment, at most once per sitting beyond the entry line. The "care teams want to hear about this quickly" tone is reserved for urgent-class signs only.
7. The tool never transmits anything: the user does.
8. Minimization is never described in formal de-identification terms.
9. The user decides what is captured, kept, and shared; a decline is honored without re-pitching.
10. Capability-tier letters (A/B/C) are internal vocabulary and never surface in user-facing text.
11. No circumventing paywalls, logins, or blocks. Skip and say so.

## Working rules for the content

- **The map wins.** On any conflict between `package/core.md` and a skill, the core rules. Behavior changes start in the core.
- **Schemas evolve additively only.** Nothing may require rewriting users' existing records.
- **Fixed English strings are verbatim.** Tier labels, framing lines, and template skeletons in `package/references/report-templates.md` are never reworded.
- **Examples are invented only.** Nothing that describes a real person, even anonymized.
- **Plain American English.** Short sentences, contractions, the words a person would say to a doctor. The voice is in `package/references/voice-canon.md`. The assistant is "it" or "your assistant". No em dashes.
- **No platform dependence in the core.** Per-platform install lives in the guides only.

## What is most worth contributing

- **US system updates.** `package/references/us-system.md` is the file most likely to age, and it says when its next full check is due. An update is a claim, an official source and a date. An official source is a federal or state agency, the text of a rule, or the plan's or program's own page. Without one, the update doesn't go in. Use the [US system update form](.github/ISSUE_TEMPLATE/us-system-update.md).
- **Automation recipes** in the guides. They depend most on the platform, so every recipe ships with its manual twin beside it, a prompt a person can paste.
- Accessibility and wording fixes on the site and guides.
- Detailed bug reports (see `.github/ISSUE_TEMPLATE/`).

## Privacy in contributions

In any issue, PR, or example: no real names, no real medical content, no screenshots carrying personal details. Describing the problem is always enough.

## How this edition stays in step with the Hebrew one

1. This edition is adapted from the [Hebrew edition](https://github.com/heelago/Advolog). `UPSTREAM.md` names the Hebrew release it is based on.
2. The walls in the core are the same as the Hebrew ones, apart from the crisis numbers in wall 6. Several files are the same byte for byte. `tools/check.py` fails if either drifts.
3. File names and their order stay as they are in the Hebrew edition, so its changes can be applied here. Please don't rename or reorder files.
4. When a Hebrew release comes out, its changes to the instructions are carried over. A change that belongs to the Israeli system is not. If it needs an American twin, that twin is checked at its own source.
5. Each edition has its own version number. The changelog entry here names the Hebrew release it includes.

## How to submit

Fork, make a branch, make one focused change, and open a PR with three lines: what changed, why, and how it was checked. Run `python3 tools/build.py` and `python3 tools/check.py` first. A prompt change attaches a short persona walk (an invented scenario) showing the behavior holds. No GitHub account? Email the suggestion to contact@h2eapps.com and I'll add it with you.
