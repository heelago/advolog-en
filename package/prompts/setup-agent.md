# Short prompt for an agent with a folder

<!-- The first way in: an assistant that can open one folder and download into it does the
     whole setup itself. Embedded on docs/start.html by the build. {{ADVOLOG_RELEASE_REF}}
     is replaced at build time, so this template is not part of the downloads.
     It keeps the one yes, the new-folder rule and the no-send rule, then hands over to
     package/CLAUDE.md and package/setup/agents.md. -->

## English

```
I want to install Advolog, a free, open toolkit that helps organize medical information and prepare questions for a doctor. You can open one folder and download into it.
Before the download: tell me in three lines what the toolkit does and what it does not do, and ask me for one yes, only to download the public package.
After my yes: download package/ from https://github.com/heelago/advolog-en/tree/{{ADVOLOG_RELEASE_REF}}/package into a new folder used only for this. If one file is easier, this is the zip: https://github.com/heelago/advolog-en/raw/{{ADVOLOG_RELEASE_REF}}/docs/advolog.zip
If the folder already has files, pick a new unique name. Never extract into an existing project folder or the current folder. Write the exact absolute path on its own line.
Read package/CLAUDE.md and package/setup/agents.md and follow them. Do the whole setup yourself, and tell me only what is left for me to do, one step per message. Do not send anything to anyone.
```
