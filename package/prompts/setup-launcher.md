# Start-button launcher (used only inside a ?q= link)

<!-- The Start buttons on the home page put this block into a new chat.
     {{ADVOLOG_RELEASE_REF}} is replaced at build time.
     It carries the one-yes rule and the no-send rule, then hands over to the full
     setup prompt at the pinned ref. No lesson lives only here: if the full prompt
     cannot be opened, it sends the person back to the copy button.
     The block's URL-encoded length stays at most 4,500 characters. The cap moves
     only with a dated test result.
     The buttons are switched in tools/setup_flow.py (START_BUTTONS). -->

## English

```
I want to start with Advolog, a free, open package for medical self-advocacy. One step and one question per message, in plain language.
Before I say yes: do not open any address. Tell me in three short lines that Advolog is a set of files that runs here in this chat, that privacy is the same as using this assistant normally, that it does not diagnose, recommend treatment, handle emergencies, or send anything, and that I do not need to share anything personal yet. Ask for one yes, only to read the public package.
After my yes: read https://raw.githubusercontent.com/heelago/advolog-en/{{ADVOLOG_RELEASE_REF}}/package/web/setup-from-repo.md and follow its English block from step 2. If it does not open, say so in one line and ask me to copy the full instruction from https://advolog-en.h2eapps.com/#get. Do not improvise a setup. Do not send anything to anyone.
```
