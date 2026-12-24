# Tools

```
python3 tools/build.py
python3 tools/check.py
```

`build.py` reads `package/core.md`, `package/skills/`, `package/references/`, and `package/prompts/`, and writes `package/web/`, the fallback bundle, `docs/parts/`, `docs/download/`, and three zips. `instructions.md` is an exact copy of `core.md`, so the paste stays within the 7,000-character Instructions cap. No live test has confirmed that the field holds it.

`check.py` fails if that cap is exceeded, if a starter paste exceeds 10,000 characters, if a fixed string drifts, if a model name appears outside `package/setup/platform-facts.md`, if a Hebrew letter appears in a file that is not on its pending list, or if an address differs from `edition.py`. `check.py --release` also needs an empty pending list, no unfilled slot, a confirmed address, and no `handoff/` folder.

`edition.py` holds the site address, the repository name, the release tag, and the Hebrew release this edition is based on. `set_address.py OLD NEW` moves the address or the repository name in every file.

`setup_flow.py` holds the setup switches. `flow_states.py` builds and checks every switch state in a temporary copy.

A monthly facts routine is not in this version. The paste for it is `package/prompts/capabilities.md`. It would draft a note. It would not push.
