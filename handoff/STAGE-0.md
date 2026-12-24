# Stage 0: the private repo

**Done**
- Private repo `heelago/advolog-en` created. It is not a fork. Pages is off.
- `main` holds the full history of the Hebrew edition up to `821bfb2`, plus the commits of this stage.
- `docs/CNAME` deleted. `UPSTREAM.md` added.
- In the clone used for this stage, the Hebrew repo is a remote named `hebrew`, fetch only (push address set to `DISABLED`). A new clone has to set this up again.

**Checked**
- Visibility: PRIVATE. Tags on origin: none.
- Files compared with `821bfb2`: only `docs/CNAME` and `UPSTREAM.md` differ.
- `python3 tools/check.py` last line: `check.py: ok`

**Good to know**
- The tag `v2.1.0` points to `42286bd`. `821bfb2` is the merge commit right after it on the Hebrew `main`. Their files are identical, so the line numbers in the plan hold for both.
- The Hebrew edition already has a tag named `v1.0.0`, and this edition plans to release as `v1.0.0`. Fetching the Hebrew tags puts the Hebrew `v1.0.0` in the local clone. Before stage 14 tags a release, delete that local tag and check that `v1.0.0` points to this edition's commit. Never run `git push --tags`.
- For the same reason, fetch only the Hebrew tag that is needed when porting, not all tags.

**Not done**
- Nothing left over from this stage.

**Next**
- Stage 1A: tools and package files. No answer is needed before it starts.
