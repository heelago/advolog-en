Part 20 of 25. Open this part when setting up a project or checking a screen. This part continues part 19. Read from part 19 through this part as one file.
Files in this part: package/setup/setup-grok.md, package/setup/agents.md

===== FILE package/setup/setup-grok.md =====
# Open the Advolog folder with Grok Bot

What you share is your choice. Read Grok Bot's privacy options before you share health details. [Privacy and approvals](https://docs.grok.com/grok-bot/approvals-security-and-privacy)

**Where is the record?** In a folder setup the file is `package/my-record.md`, beside `core.md`. Keep the main copy in a folder on your own computer. If the folder is on Grok Bot’s cloud computer, the record lives there too, and every Bot you own can access it. Ask the Bot to name the computer and folder holding the file. For a cloud folder, ask for a downloadable copy. Downloading leaves the cloud copy in place. [Computer and apps](https://docs.grok.com/grok-bot/computer-and-apps)

## Open the folder and choose permissions

If your screen looks different, your screen decides.

1. If you need the package, use the [v1.0.1 setup instructions](https://github.com/heelago/advolog-en/blob/v1.0.1/package/web/setup-from-repo.md). One yes downloads the public package only. The Bot downloads and extracts into a new folder used only for this, for example `/workspace/advolog-package/`. Before the download it checks that the folder does not exist or is empty. If it has files, it never reuses it: it picks a new unique name. It never extracts into an existing project folder, a shared working folder such as `/workspace/advolog/`, or the current folder. Ask the Bot to write the exact absolute path on its own line, in plain text. After extraction, reopen the `package/` folder inside that path. Ask the Bot to read `AGENTS.md` and `core.md` before starting. If it cannot read them, stop here and do not go on with the folder setup.
2. Opening a folder requires no template import. If you later choose to add a third-party template, read the terms shown first. Adding it accepts those terms. [Templates and terms](https://docs.grok.com/grok-bot/bots)
3. On desktop, open Settings → General → Bot and keep Auto Review on. It checks each action before it runs. Under Custom rules add one rule for reading your record and another for sharing a file outside the chat. For each rule the fields are When Grok Bot wants to: and then It should:. The choice is Allow automatically or Ask first, then Add Rule. Choose Ask first. Check the file and destination on any approval card. You handle all sending yourself. [Approval rules](https://docs.grok.com/grok-bot/approvals-security-and-privacy)
4. Connect apps opens from the sidebar. On mobile: the avatar, then Connect apps. It is not a Settings row. An installed app may still ask you to sign in. You can skip it. The record needs no mailbox or Drive connection. On a computer: Settings → Computer → Your computer, then Execution on this computer. The choices are Ask every time, Always allow, and Never allow. Ask every time is the default and the recommendation. Before a desktop is listed, the label may read Execution on local computer. Read Dec 3, 2026. [Computer and apps](https://docs.grok.com/grok-bot/computer-and-apps)
5. No scheduled routines are packed. After setup, choose a check from `prompts/` and paste it whenever you want. If you later decide to schedule one, click the bot's name at the top of the chat to open its details. Routines are on the Details tab, in Instruction and When to run. Read Dec 3, 2026. [Routines](https://docs.grok.com/grok-bot/skills-routines-and-automations)
===== END package/setup/setup-grok.md =====

===== FILE package/setup/agents.md =====
# A personal agent, how to choose a setup

One framework. Look at what is actually here, and guide the person to the best setup they can use. There is only one yes, and it downloads the public package. Nothing is sent. The record is files, named `my-record.md`, not memory and not chat history.

Advolog builds on what each AI can already do and gives it the role and framework of a personal medical advocate. Claude, ChatGPT, Codex, Dot, and Grok Bot are supported paths.

The order: if one folder can be opened and downloaded into, that is the first path. The assistant downloads the package, unpacks it and does the rest itself, and tells the person only what is left for them to do. The short starter text, `starter/`, is for a plain chat with no folder. If a Claude Project is on the screen, that is the primary surface, with the coordinator off. If the chat is ChatGPT, a private project with project-only memory. If you are already Dot or Grok Bot, stay there under the rules below. Without any of those, a plain chat with the short instructions and one file. Claude Duet is available in the US on the Pro, Max, Ultra, and Team plans. Read Dec 24, 2026: https://support.claude.com/en/articles/17631495-get-started-with-claude-duet. It has not been tested with Advolog, so it is not a supported path. If the screen differs, your screen decides. The exact privacy steps are on the site privacy page, checked Nov 26, 2026.

## Where the package is extracted

For every agent with a folder, including Grok Bot, Claude Code, and Codex. After the one yes:

1. Download and extract into a new folder used only for this. For example:
   `/workspace/advolog-package/`
   or another unique name, with the version that was downloaded.
2. Before the download, check that the folder does not exist or is empty. If it has files, never reuse it: pick a new unique name. A name already taken is never used again.
3. Never extract into an existing project folder, a shared working folder, or the current folder.
4. Say the exact absolute path actually used, on its own line, in plain text. If it is not a local folder, give a downloadable copy.
5. Check quietly that the instructions and the needed parts were read, and say so in one line. The details only if asked, or if something is missing.

## A Claude Project

One main chat. Project files hold `web/instructions.md`, `web/advolog-modules.md`, and `my-record.md` if it already exists.

When creating the project, checked Dec 3, 2026: `Project coordinator` is off by default. Leave it off. The screen can show a card, Let Claude coordinate this project. Leave that card unclicked. On opens a Claude Code style project. Off gives a normal project. A side thread starts on its own only if the switch is left on.

Instructions, checked Dec 3, 2026: on the project page, the right panel Instructions, then Add, which opens Set project instructions, then Save instructions. The row then shows Edit. If the screen still shows Add, then Edit, then the Project instructions field, that is the Nov 26, 2026 path. If the screen still shows the Nov 23, 2026 path, that is the older fallback: the gear, Project settings, the Memory tab, the same field. Files: the Context Add menu. Checked Dec 3, 2026: Upload from device (Files or Folder), Add text content, GitHub, and Drive. To delete a project: the chevron next to the project name in the header, then Delete.

Memory: each project has its own. `Use account memory` may be on. For a medical record, consider turning it off, so details do not come in from other chats. Health topics are not saved to memory by default, unless Include sensitive topics in memory is on. Leave that off. A memory file the assistant writes, such as `MEMORY.md`, may say only that setup is done and the record lives in `my-record.md`.

Monthly recap, Reflect: when memory is on, Claude summarizes chat topics. Stored reflections stay until they are deleted with Delete stored reflections on the Reflect page. Incognito chats, and chats that use a health integration, are left out of the recap. Read Nov 26, 2026: https://support.claude.com/en/articles/15672559-see-your-monthly-recap

In the US, Claude offers health features in beta on the Pro, Max and Ultra plans, which can read Apple Health or Health Connect on your phone if you allow it. Advolog works without them and doesn't rely on them: your record stays in your own files. Help pages for [iPhone](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps) and [Android](https://support.claude.com/en/articles/11869629-use-claude-with-android-apps), read Dec 24, 2026.

Scheduled checkups: the texts in `prompts/` (sweep, freshness, capabilities, weekly log). Where the screen offers a scheduled task, that text is the task. Do not connect email or a drive for the record.

Privacy: Settings, Privacy, turn off Help Improve our AI models. The name on the screen may differ slightly. Checked Nov 26, 2026.

## A ChatGPT project

A private project, checked Dec 3, 2026: the + next to Projects in the sidebar (it may also show Add new project), which opens Create project. The fields are Project name and Default memory. Instructions: Project actions, next to Share, then Project settings. The dialog has Project name, Instructions, Memory with a Default button, and Space access. Edit Instructions, then Save. Open the raw address of `web/instructions.md` in the browser, select all, copy, and paste. The chat does not retype or summarize it. The text starts with # Advolog constitution. Files: the Sources tab beside Chats, Add sources, the Upload tile. The drag zone may not work. If GitHub cannot be reached, or the zip cannot be read, upload `web/instructions.md` and `web/advolog-modules.md`. `web/instructions.md` is the same text as `core.md`. Attach `my-record.md`. A new chat: the composer says New chat in, then the project name. Project actions is on the project's row in the sidebar. The project page has Share and a ... button. The Project actions menu shows Project settings and Pin project. Delete: the Delete project button inside Project settings, then Delete permanently. Files saved in Space are not deleted. A draft about you does not need the file. Leave blanks for missing details. A draft about someone else waits for the file and readable consent.

Project-only memory, checked Nov 26, 2026: Project actions, next to Share, Project settings, under Memory, Project-only memory. It may take a few hours. ChatGPT Work is not available inside that project (checked Aug 14, 2026).

OpenAI writes, on the Health in ChatGPT page read on Nov 26, 2026: for someone else's information, use a separate account or a separate project with project-only memory and uploaded files. For health chats, a separate project with that same memory. That matches this setup, and the path for keeping a record for someone close, only with consent. https://help.openai.com/en/articles/20001036-health-in-chatgpt

In the US, ChatGPT may show Health to users 18 and older on the Free, Go, Plus and Pro plans, and you can choose to connect medical records or Apple Health to it. Advolog works without Health and doesn't rely on it: your record stays in your own files. [OpenAI's page](https://openai.com/index/health-in-chatgpt/), read Dec 24, 2026.

When memory is on, conversations that use Health can create memories for later chats. Do not put health details into memory.

Privacy: Settings, Data controls, turn off Improve the model for everyone. On a personal account it is on by default. Checked Nov 26, 2026.

Scheduled checkups: where the screen offers a Task, the text is one of the files in `prompts/`.

## Dot

The same ChatGPT setting, Improve the model for everyone, also covers a dot's conversations, actions, and automations. Read Nov 26, 2026. A dot has its own memory, and it stays on even when ChatGPT's memory is off. A single item cannot be deleted. Deleting the dot starts deleting its memory. Do not tell it health details you would not want kept. Do not connect a mailbox for the record. Setup is the same instruction, and the same package.

## Grok Bot

What you share is your choice. Read Grok Bot's privacy options before you share health details. [Privacy and approvals](https://docs.grok.com/grok-bot/approvals-security-and-privacy)

Keep `package/my-record.md` on your own computer. Every Bot you own shares one cloud computer. You can ask a personal Bot what it remembers and ask it to forget. Resetting a chat leaves its memory in place. Reopen `package/` and follow `AGENTS.md` to read `core.md` first. [Folder setup and permissions](setup-grok.md)

## Claude Code, or a folder agent such as Codex

Claude Code reads `CLAUDE.md`. Codex reads `AGENTS.md`. The two files match, and both send you to `core.md` first. The folder is the setup: the record sits beside the package, not in a shared folder. After a download, close and reopen `package/` so the file loads. Scheduled checkups: read `prompts/` when asked, or put that text in a scheduled task if the screen offers one. Do not connect email for the record. The training switch is the account's, and the steps are on the privacy page.

## A plain chat

When there is no project and no folder: paste `web/instructions.md` (at most 7,000 characters) and upload one file, `web/advolog-modules.md`. Save `my-record.md` at the end. Keep health details out of memory. A checkup is pasting the prompt, when you want it.
===== END package/setup/agents.md =====

===== END PART 20 =====
Next part: advolog-part-21.md
