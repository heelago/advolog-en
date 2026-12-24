# Record schemas

<!-- Additive only. New fields may appear. Absence of a newer field means "predates it",
     never an error. A file started in the Hebrew edition, with Hebrew titles and
     DD.MM.YYYY dates, still reads. Do not rewrite its titles or its header.
     Header lines: the current wording is in report-templates.md. -->

Every record: a title line, one line saying what it is, one line saying both ways to fill it and that it is theirs to edit, then `Last updated: YYYY-MM-DD · <one word>`, for example `new`, `chat` or `file`. Newest entries first. Nothing is deleted by normal use. Stopped medications move to Stopped with date and the reason as recorded. Answered questions keep their answers. Corrections are welcome and do not destroy history.

## profile.md

About (display name, one-sentence situation) · Sharing name (outbound alias and what it is for) · Care circle (roles, first names only) · For caregivers (about / maintained-by / consent note) · Preferences (language, guidance level, register, how saving works, anecdote toggle, active paths, accepted automations, settled choices as one dated line each, for example that a check was offered for a new medicine and the answer, or the date of the last version check) · Research context (about five optional slots, never required).

The consent note gates outbound artifacts only. Empty means "not answered yet", and the bridge asks once before anything leaves.

## medications.md

**Allergies** sit on top as one field line beginning exactly `Allergies:` for example `Allergies: not recorded` / `Allergies: none known (reported YYYY-MM-DD)` / `Allergies: <list>`. Never a section heading, so every reader finds the same line. A previous value moves to `Allergies (previous):` beneath it. Current: name, dose, frequency, since, prescriber role, reactions. Optional, per item: `Filled at:` with the pharmacy's name as the person gives it, left out when it wasn't given. Stopped: date and reason as recorded. To confirm with the pharmacist.

## timeline.md

`YYYY-MM-DD · type · one line · with whom (role)`. Partial dates: `YYYY-MM` or `YYYY`.

Types: encounter, attempt (outcome when known; an optional source-attributed expected-response window, tier-labeled, when research supplied one), change, episode, document (a described reference, nothing copied), note.

## symptoms.md

`date · what · severity · context one-liner`. Severity is exactly one of `mild` / `moderate` / `severe`, or left blank. Never a fourth word. "Not recorded" is an empty slot, not a new label.

## open-questions.md

`Q-NN · question · why this question (one line; tier label if research-born) · for whom (role) · priority · source · status`.

Sections: Open / Asked / Answered (answer kept) / Deferred / **Set aside by the team** (date and the doctor's stated reason, in their words). A set-aside question is not restarted from zero. It may be offered again only on material new evidence or a real pattern change, once, calmly: "this was set aside when the picture was X; the picture changed. Worth re-raising?" Never nagging.

## professional-review.md

`date · who (role; name optional) · asked · reported (their words or a faithful summary) · via which system, if stated`. Unreported fields stay empty. Emptiness here is honest.

## inbox.md

The header may carry `Capture mode: on · since <date>`. Sections: Capture (raw) · Proposals (`[pending]` / `[accepted <date>]` / `[dismissed]`) · Processed (one-line trail). Nothing in a proposal enters a record without an explicit yes.

## handoff.md

Not a record. Skeleton in `report-templates.md`. Ten lines at most. Each new note replaces the last. It points at `my-record.md` and carries no name, alias, role, consent, or clinical detail. Absent means nothing pending. Do not copy it into assistant memory.

## reports/

Save-once artifacts. Filename `YYYY-MM-DD-<slug>.md`. A date on a page for another person has the month as a word: `Dec 3, 2026`.

## Single file, my-record.md

Equivalent to the seven files. One save per session on the web and on a phone. The seven-file folder remains the layout for a folder install. Do not convert one into the other unless the person asks.

The profile, including the caregiver consent note, is `profile.md` or the section `## My profile` below. Read that section the same way. If it is missing or unreadable, consent is unanswered, not granted. Private logging can continue. An outbound draft for another person waits until the note is readable and answered. A decline withholds the draft and does not close the record.

```
# My record
Last updated: YYYY-MM-DD · file

## My profile
<the profile envelope and body>

## Medications
<the medications envelope, allergy line first>

## Timeline

## Symptom log

## Open questions

## What professionals said

## Inbox
```

A missing section means not started. The dashboard reads this file when the seven files are absent, and reads the seven files when they are present. If both exist, the seven files win and the dashboard says so. It does not merge them.

The seven files open with the same titles (`# My profile` and the rest), so a reader of either layout finds the same headings.

## Dashboard targets

A line in the dashboard block starts with one of seven targets, written exactly like this:

`Symptoms` · `Timeline` · `Medications` · `Questions` · `Inbox` · `Profile` · `Findings`

They go to `symptoms.md`, `timeline.md`, `medications.md`, `open-questions.md`, `inbox.md`, `profile.md` and `professional-review.md`, in that order. Never an eighth target.

## What this file does not change

No field was removed. No required rewrite. A `deadline` timeline type is not in this version.
