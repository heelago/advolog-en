Part 21 of 24. Open this part when setting up a project or checking a screen. This part continues part 20. Read from part 18 through this part as one file.
Files in this part: package/setup/platform-facts.md (1/2)

===== FILE package/setup/platform-facts.md (1/2) =====
# Platform facts

**Version:** 1.0.0 · first full check Nov 11, 2026 · single rows re-checked on the dates they carry.

**Where the dates come from:** screen labels and click paths were checked for the Hebrew edition, on English-language screens, on one account. They keep those dates and weren't walked again for this edition. The rows that differ for a US reader (C10, C13, G11, G13) were read again on Dec 24, 2026 at the companies' own pages, through a page reader that sometimes returns a saved copy.

**Owner:** the Advolog maintainers, contact@h2eapps.com. **Rhythm:** every row here is read again against the platform's own help page once a month, and before each release. **Next full check due:** 2027-01-11. A row older than three months counts as unverified until it is read again: your screen decides. `tools/check.py` prints a reminder once the due date has passed.

Advolog limits project Instructions to 7,000 characters. OpenAI did not publish a project field limit in the sources checked. The separate chat composer converts pastes over 10,000 characters to attachments (G7). Paste the setup instruction as a single block.

**Models, Nov 15, 2026:** the recommended all-round default, where the plan offers it, is Opus 5.5 at medium effort (C9: default effort medium, do not turn thinking off). Fable is an optional step the assistant may offer once, never switch by itself, for a hard decision, conflicting information, or complex bureaucracy. Fable is on paid plans, not Free (C8). The facts file does not say whether Free includes Opus 5.5.

**Agents, Nov 26, 2026:** the name is Dot, singular, and Grok Bot. Claude Duet is available in the US on Pro, Max, Ultra, and Team plans (C10, read Dec 24, 2026). It has not been tested with Advolog, so it is not a supported path. This file has no separate product row for Dot. Microsoft Copilot is not a path. Copilot Health is temporarily unavailable as of October 2026: https://support.microsoft.com/en-us/microsoft-copilot/copilot-health

**Reflect, read Nov 26, 2026:** https://support.claude.com/en/articles/15672559-see-your-monthly-recap The monthly recap summarizes chat topics when memory is on. Stored reflections stay until "Delete stored reflections" on the Reflect page. Incognito chats and chats that use a health integration are left out. The page text received on Nov 26, 2026 does not use the word beta. It says a recap saved before November 24 does not include sessions until it is regenerated.

**ChatGPT Health memories, read Nov 26, 2026:** https://help.openai.com/en/articles/20001036-health-in-chatgpt When memory is on, conversations that use Health can create memories for later chats. The same page says: for someone else's information, use a separate account or a separate project with project-only memory and uploaded files. That help page did not open on Dec 24, 2026. OpenAI's Health privacy notice, updated Nov 19, 2026, did: https://openai.com/policies/health-privacy-policy/ It says data synced from connected accounts is not used to train foundation models, that conversations that reference that data may be used to improve models depending on the person's settings, and that Health conversations can create memories when memory is on. Availability is in G13.

**Claude projects, checked Nov 23, 2026, Nov 26, 2026 and Dec 3, 2026.** Controls vary by rollout. For a standard project, leave `Project coordinator` off. If enabled, it can start separate tasks. Use Instructions, Add, then Save instructions. On older screens look under Add, Edit, Project instructions, or open Project settings and check the Memory tab. Context can accept uploaded files or folders. Use the controls shown in the current interface.

Check `Use account memory` before adding health information. Consider turning it off so details from other chats stay out of the project. Auto memory is not a medical record. A memory file may say only that setup is done and that the record lives in `my-record.md`. Consent is read only from the attached `my-record.md`. Neither earlier messages nor a handoff note can supply missing consent.

Anthropic's pages (https://code.claude.com/docs/en/claude-projects and https://claude.com/resources/articles/projects-redesigned), read Nov 23, 2026, describe a public beta rolling out on Pro, Max, and Ultra, not on Team or Enterprise yet, and say existing classic projects keep working until the rollout reaches them. Availability may vary. These pages do not document sending directly from a dashboard into a project chat.

**ChatGPT projects, checked Dec 3, 2026.** Open Projects, create a project, then use Project actions and Project settings to edit Instructions. Add files from Sources, Add sources, Upload. Deleting a project does not remove files saved in Space. A draft about the person does not need `my-record.md`. Leave blanks for missing details. A draft about someone else waits for the attached file and readable consent.

**Project files and consent (checked Nov 26, 2026).** In Claude, a download may be in a menu. Removing a file from Context may require a right-click. A chat can still contain earlier messages after removal. When asked for a draft for a clinician, clinic or insurer while the record is unavailable, start with "The record isn't attached." and ask whether the request is about the person writing or someone they care for. Offer private logging if a draft is withheld. The assistant must leave project instructions unchanged. A draft is never permission to send.

**Project controls.** In Claude, check the menu next to the project name before deleting a project. In ChatGPT, open Project settings, select Delete project and review the confirmation before using Delete permanently. Check separately for files saved in Space. Removing a project does not remove those files.

Claude web uses project knowledge. For a skill upload, use the ZIP with a single skill folder. The twelve-skill ZIP is for a folder installation.

## Vendor documentation

The initial review took place on Nov 11, 2026. Later checks are dated separately. "Opened Nov 11, 2026" and "updated today" refer to that first review. Product availability and labels can change.

Status key:
- **verified**: stated on an official page opened on the row's date.
- **corrected**: the brief or the repo said something different; the official page wins.
- **not stated**: the official pages are silent; only third parties give a number.
- **needs live test**: the available documentation does not establish what happens in a project.

## Claude (Anthropic)

| # | Fact | Status | Source | Date on source | Effect on Advolog |
|---|---|---|---|---|---|
| C1 | Skills are available on Free, Pro, Max, Ultra, Team and Enterprise, and require "Code execution and file creation" (called "Create and edit files" in the new settings layout) to be on | verified | https://support.claude.com/en/articles/12512180-use-skills-in-claude | Page "updated today" | Guide step 1 for Claude must tell the user to switch that setting on first. |
| C2 | Upload path: Customize > Skills > + > Create skill > Upload a skill > "Upload a ZIP file containing your skill folder" (singular). Listed upload errors include "Skill folder name doesn't match the skill name". Best practice on the page: "Create separate skills for different purposes" | verified | Same as C1 | Same | Use a ZIP with one skill folder. Support for several folders in one upload is unconfirmed. |
| C3 | Skills sync to Claude Code from version 2.1.273 | verified | Same as C1 | Same | Check the installed version before relying on skill sync. |
| C4 | Project knowledge RAG is on paid plans only (Pro, Max, Ultra, Team, Enterprise). It turns on automatically "when your project knowledge approaches the context window limit". No numeric threshold is published. When on, a visual indicator shows, and Claude uses a "project knowledge search" tool. On Free, project capacity is simply the context window | verified (threshold not stated) | https://support.claude.com/en/articles/11473015 | Opened Nov 11, 2026 | The modules may be searched or loaded in full. Check the project knowledge indicator before relying on retrieval. |
| C5 | Claude Docs is on Free, Pro, Max, Ultra, Team and Enterprise, on by default (Enterprise turned on by default from Oct 15, 2026). Free plans cannot send share invitations | verified | https://support.claude.com/en/articles/16923645-get-started-with-claude-docs | Opened Nov 11, 2026 | Decision 35 (Docs over Motion) stands. Note for guides: a Free user can share by link, not by invitation. |
| C6 | Claude Motion is a beta on Team and Enterprise only. Docs, Slides and Design are out of beta on every plan, Free included. Standalone claude.ai/design closes on December 14 | verified | https://claude.com/resources/articles/dashboards-and-motion | Opened Nov 11, 2026 | Decision 35 stands: no Motion in the patient path. |
| C7 | Fable 5.2 and Mythos 5.2 announced November 9, 2026: up to 30% faster than 5.1, USD 8 / 40 per million input / output tokens | verified | https://www.anthropic.com/claude-fable-and-mythos-5-2 | Nov 9, 2026 | None for patients. |
| C8 | Fable plan access: Fable 5.2, 5.1 and 5 on all paid plans, not Free. Max, Ultra and premium seats: up to 50% of weekly limits. Pro and standard Team seats: usage credits. Claude Code minimum versions: Fable 5.2 needs 2.1.321, 5.1 needs 2.1.255, 5 needs 2.1.170 | verified | https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan | Opened Nov 11, 2026 | Advolog does not require Fable. Check the plan and version requirements before using it. |
| C9 | Opus 5.5 released Sep 22, 2026: performs at about Fable 5.1 level for about 40% less; default effort medium; "no longer available with thinking mode switched off"; more resistant to prompt injection | verified | Opus 5.5 "what's new" page on platform.claude.com (resolves, 200) | Sep 22, 2026 | Guides must not tell Claude users to switch thinking off. |
| C10 | Claude Duet left research preview on Dec 10, 2026. It is available on Pro, Max, Ultra, and Team plans billed in a supported country, and the United States is on the list. On by default for most Team plans, and an owner can turn it on or off. Not on Free. It has not been tested with Advolog | verified, not tested with Advolog | https://support.claude.com/en/articles/17631495-get-started-with-claude-duet and https://claude.com/changelog/claude-duet-out-of-research-preview | First page read Dec 24, 2026. The preview date was read Dec 11, 2026 | Not a supported path until a live test. No start-page card yet. |
| C11 | Fable 5 prompting guide: "Skills developed for prior models are often too prescriptive for Claude Fable 5 and can degrade output quality"; Fable 5 runs safety classifiers on offensive cyber, biology and life sciences content | verified | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5 | Opened Nov 11, 2026 | Supports the brief's "shorter, less prescriptive modules" item. The biology classifier is worth knowing: if a patient's medical text trips it, Fable may refuse. Mention only in the builder notes, not in patient copy. |
| C12 | Opus 5 prompting guide: "Claude Opus 5 verifies its own work without being told to. If your prompt contains explicit verification instructions ... remove them: instructions like these cause over-verification". Context window 1M tokens, default and maximum | verified | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5 | Opened Nov 11, 2026 | Supports removing "check your work" lines from module text. |
| C13 | Claude's health features on the phone: beta, US only, on Pro, Max, and Ultra. Claude can read Apple Health or Health Connect data after the person allows it, and can't change it. By default Claude doesn't save health information to memory. "Include sensitive topics in memory" changes that. The HealthEx connector, also US only and on the same plans, brings in records from a person's providers when they choose to connect it | verified | https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps, https://support.claude.com/en/articles/11869629-use-claude-with-android-apps, and https://academy.claude.com/tutorials/using-the-healthex-connector-in-claude | Read Dec 24, 2026. The Android page was updated Oct 30, 2026. The HealthEx page was a copy saved Nov 14, 2026 | A US reader may see these. Advolog works without them and doesn't rely on them. The record stays in the files. |

## ChatGPT (OpenAI)

| # | Fact | Status | Source | Date on source | Effect on Advolog |
|---|---|---|---|---|---|
| G1 | Chat runs GPT-6 since Oct 7, 2026: GPT-6 Sol on Plus, Pro, Business and Enterprise; GPT-6 Luna on Free and Go (from Oct 8). Reasoning options run from Instant through Extra High. The Pro option uses GPT-6 Astra | verified | https://help.openai.com/en/articles/6825453-chatgpt-release-notes (Oct 7 entry) | Oct 7, 2026 | Repo guides that name "GPT-5.6 Luna" are out of date. Decision 9 (no model names in patient copy) protects against the next change. |
| G2 | GPT-6.1 Sol (Sep 29, 2026) and GPT-6.1 Terra (Oct 26, 2026) run in ChatGPT Work and Codex only, on Plus, Pro, Business, Enterprise and Edu. Not in Chat | verified | Release notes, Sep 29 and Oct 26 entries; https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex | Sep 29, Oct 26, 2026 | No change to the plan. |
| G3 | Naming trap: on Sep 22 OpenAI added "GPT-6 Sol and GPT-6 Luna in Work and Codex. These models are separate from the models available in Chat" | verified | Release notes, Sep 22 entry | Sep 22, 2026 | Same names, different models. Another reason for decision 9. |
| G4 | Free and Go have a Think button on the web (since Aug 14, 2026). Plus and Pro no longer auto-switch from Instant to Thinking (Sep 14, 2026) | verified | Release notes, Aug 14 and Sep 14 entries | Aug to Sep 2026 | **Small correction to the brief:** the old guides' "Think" option is not wrong for Free and Go on the web; it is the right word there. "Choose Instant" is still stale for paid plans, where the picker now shows reasoning levels. |
| G5 | Project Instructions field: **no character limit is stated** on any official page opened Nov 11, 2026 (Projects help, release notes). Third parties (Elephas, a Reddit report of Sep 26, 2026) say 8,000 characters; a Japanese write-up of Oct 4, 2026 found no official figure | not stated, needs live test | Projects help on help.openai.com; third-party pages as named | Opened Nov 11, 2026 | Advolog uses a 7,000-character cap. The live field limit is unconfirmed. |
| G6 | Global custom instructions (not project Instructions): 5,000 characters on Plus, Pro, Business, Enterprise and Education since Jul 15, 2026 (up from 1,500). Free and Go remain at 1,500 | verified | Release notes, Jul 15 entry | Jul 15, 2026 | Do not confuse with G5. Not used by Advolog. |
===== END package/setup/platform-facts.md (1/2) =====

===== END PART 21 =====
Next part: advolog-part-22.md
