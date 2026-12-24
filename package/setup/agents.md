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
