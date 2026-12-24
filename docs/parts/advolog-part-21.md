Part 21 of 25. Open this part when setting up a project or checking a screen. This part continues part 20. Read from part 19 through this part as one file.
Files in this part: package/setup/dashboard-guide.md, package/setup/support-matrix.md

===== FILE package/setup/dashboard-guide.md =====
<!-- The dashboard's section of the setup guides, and the standalone explanation inside the package.
     The Guides page on the site carries the same content. -->

# The dashboard, the full guide

The dashboard is one file, `dashboard.html`, that sits in your records folder. It isn't a website, an app to install or a service. You open it in a browser, it shows what's in your records, and it adds updates from the chat only after you approve them. It all happens on your computer. The file has no network access, no account and no server.

**The dashboard is made for a computer.** It needs a browser that can open a folder, such as Chrome or Edge on a computer. On a phone, work in the chat with one record file, `my-record.md`.

**Status of this edition:** its parsing and text cleanup are checked with `tools/dash_check.mjs` on an invented record. Opened in Chrome on a Mac on Dec 24, 2026, with an invented record in a real folder: it showed the record. The same day, saving to a real folder was tried in Chrome, and the change was on disk in both layouts: `symptoms.md` with the seven files, and `my-record.md` with the single file. Opened on a phone: no.

**You don't need the dashboard.** Everything also works in the chat alone. If this feels like too much, keep talking to your assistant, and it will help you save one file at a time.

## How it's built

Your records are plain text files in one folder: medications, timeline, symptom log, open questions and more. Any text editor opens them. The chat is where you say what happened, ask questions and prepare reports. The dashboard shows what's written and adds what the chat proposed.

**When you use the dashboard, the chat proposes and you apply.** The chat doesn't touch the files. If you work with an assistant that can open a folder, there's another way: it writes the files itself, still only with your consent, and says so at every save. The dashboard is for people who want to approve each addition with a click.

## Connecting for the first time

1. **Make sure the file is in your records folder.** If you downloaded the package as a zip, extract it first: on Windows, right-click it and choose "Extract All". On a Mac, double-click it. The dashboard won't work from inside the zip.
2. **Open the file in a browser that supports folder access**, such as Chrome or Edge. A double-click is usually enough. If another program opens, right-click the file, choose "Open with", and pick the browser.
3. **Click "Choose the folder"** and pick the folder the file sits in. The browser asks you to approve access. That's the only permission the dashboard needs. Dragging the folder into the window works too.
4. **You're connected.** The seven record files are created if they don't exist, and read if they do. If the folder has only `my-record.md`, the dashboard reads that and doesn't create the seven files. If both are there, it shows the seven files, says so, and doesn't merge them.

If your browser doesn't offer folder access, the dashboard says so. Keep working in the chat, or open the dashboard in a computer browser that supports it. "Redact an image" and "Clean up text" work without a folder.

**A record that began in the Hebrew edition** opens too. If it's a single `my-record.md`, the first save changes the headings of its seven parts to English. Your own text stays as you wrote it.

## Day to day

**From the chat to your files.** At the end of a chat, ask: "Give me an update block." You get one block of text with everything new. Copy it, paste it into "Paste from the chat", and click "Check the block". Each item shows what it is and where it goes. Apply items one by one, or click "Apply all". Nothing is written until you do.

The block looks like this:

```
◇ Update from the chat · 2026-12-03
Symptoms + · 2026-12-03 · headache · moderate · in the afternoon
Timeline + · 2026-12-03 · encounter · visit with the primary care doctor
Questions + · Q-05 · Is another blood test worth doing? · the weakness continues
```

Every line starts with a target: Symptoms, Timeline, Medications, Questions, Inbox, Profile or Findings. Then comes `+ ·`, then the line as it will be saved. A line the dashboard can't read is shown in red and isn't added. If it finds no update lines, ask the chat: "Give me the block again, in the dashboard's format."

If an item fails to apply, for example because the folder moved, it stays in the list. Try again, or ask for a new block.

**From your files to the next chat.** Click "Copy the context block" and paste it as the first message of a new chat. It says how many questions are open, how much is in the log and the timeline, and what to read first. It doesn't carry the record itself. The chat needs the record files too: in a project they're already there, with folder access your assistant reads them, and in a regular web chat you attach them.

## The panels

Most panels have a "?" button with a short explanation.

- **Allergies** sit in the strip at the top. If the strip asks you to check the file, the medications record mentions an allergy somewhere other than its `Allergies:` line. Ask the chat for an update block that fixes that line.
- **Paste from the chat** checks the update block and applies it.
- **Context for the next chat** copies the opening block.
- **Message for the chat** helps you write a message to copy and paste. The dashboard can't send it.
- **Inbox** holds what isn't sorted yet. Sorting happens in the chat, when you have the time.
- **Regular checks** gives you requests to copy into the chat. The results go to your inbox.
- **Open questions** is what's waiting for your care team, each with its reason.
- **Medications** lists what's taken now and what was stopped. Nothing is deleted.
- **Symptom log** has one line a day. Missing days are normal.
- **Timeline** shows visits, treatments that were tried, and documents, newest first.
- **Reports** lists what's in the `reports` folder. You save a new report there yourself: the chat prepares the file, and you put it in the folder.

## Before you share something

**Redact an image** is for photos of documents, before you upload them to a chat. Load the photo, black out what shouldn't be shared, such as a name, a member ID or a barcode, give the file a new name, and download a clean copy. The black is part of the copy's pixels and can't be removed. The original doesn't change. Upload the copy, not the original. It doesn't open PDFs, so take a screenshot of the page instead.

**Clean up text** is for text you're about to share, such as a summary or a question for a forum. It marks the identifiers it recognizes, for you to review: Social Security and Medicare numbers, member, group, account, claim and record numbers, date of birth, name, street address, phone and email. If you keep the record for someone else, add their name to the names to mark. Click a mark to turn it off. "Copy the clean version" replaces every active mark with brackets, such as [name]. Names of doctors and clinics stay, on purpose, though a clinic's phone number or address gets marked.

It works by shape and by label, so it can miss an identifier, and it can mark something that isn't one. Read the text yourself before you share it.

## Backup and restore

"Back up, download everything" saves one dated file with all your text records. Keep it in a second place, such as a USB drive. To restore, give the file to the chat, and it rebuilds the record files one at a time. Images and reports aren't in the backup. Copy the whole folder to keep those.

## Capture mode

In a hard stretch, when you don't have the energy to organize, tell the chat what happened in any form. When you paste the update block, those notes go to the inbox and wait there. You sort them later, in the chat.

## If something doesn't work

- **You clicked "Check the block" and it found nothing.** The block probably isn't in the format the dashboard reads. Go back to the chat and ask for the update block again.
- **An item failed to apply.** It isn't lost. Check that the records folder is where it was. Before you refresh the page, copy the block again so you can paste it back, because refreshing clears the list. Then connect to the folder.
- **An allergy line wasn't changed.** The dashboard doesn't bring back an earlier allergy value from a block, because the block may be an old one. If the value is right, edit the `Allergies:` line in the file yourself.
- **The dashboard asks for the folder again.** That happens every time you open or refresh it. Click "Choose the folder". Your records are as you left them.
- **Everything looks empty.** You may have picked a different folder. Connect again and choose the one with `dashboard.html` in it.
- **Something else looks wrong.** Open the files in any text editor to see exactly what's written, and tell the chat what happened.

## What the dashboard doesn't do

It doesn't use the network. It doesn't send anything to anyone. It doesn't delete records or decide for you. Your records are plain files in your folder, with or without it.

**Don't turn the dashboard into a ChatGPT Site.** A Site can be published to anyone on the internet, and chats where you create or edit a Site may be used for model training when "Improve the model for everyone" is on. The dashboard is built to run as one file on your computer, with no network.
===== END package/setup/dashboard-guide.md =====

===== FILE package/setup/support-matrix.md =====
# Support matrix

<!-- What was checked for this edition, and what wasn't. Fact rows live in platform-facts.md.
     This file does not name a model. -->

**Version 1.0.0, adapted from the Hebrew edition 2.1.0.**

| What | State |
|---|---|
| Package and site files | Built and checked with `tools/build.py` and `tools/check.py`, Dec 24, 2026 |
| US facts | Read at official pages through a page reader. Each one in `references/us-system.md` has its link and date |
| Dashboard | Opened in Chrome on a Mac with an invented record on Dec 24, 2026. The same day, saving to a real folder was tried in Chrome, and the change was on disk in seven-file mode (`symptoms.md`) and in single-file mode (`my-record.md`). Opening it on a phone: not yet tried |
| Conversations in English | None were run |
| Setup in Claude, ChatGPT or Grok Bot | Not walked for this edition |
| Project Instructions field | Never confirmed to hold 7,000 characters, in any language |

Screen labels and click paths in the guides come from the Hebrew edition's checks, on the dates beside them. If your screen looks different, your screen decides.

Written setup paths: Claude, ChatGPT, Codex, Dot, and Grok Bot. Claude is the primary surface when no tool is picked yet. ChatGPT is supported when that is the account you have. Claude Duet is available in the US on the Pro, Max, Ultra, and Team plans, read Dec 24, 2026 on the [help page](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet). It has not been tested with Advolog, so it is not a supported path.
<!-- switch:flow-matrix-en -->
<!-- /switch:flow-matrix-en -->

Do not keep the record in a shared project or a shared folder.
===== END package/setup/support-matrix.md =====

===== END PART 21 =====
Next part: advolog-part-22.md
