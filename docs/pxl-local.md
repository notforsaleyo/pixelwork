# pxl host notes for this project

Read by the pxl skill through its git-ignored `LOCAL.md`. Applies to every host
(Claude Code, Pi, Antigravity) unless a line names a host. Project rules in
`AGENTS.md` and the current thread's `README.md` come first.

These notes, including the CLI restrictions below, apply to pxl work only.
Reference image generation, editing and standalone image generation tests are
separate tasks, even when the requested style is pixel art.

## Paths

- The pxl checkout lives at `.agents/skills/pxl-pixel-art/`.
  `.claude/skills/pxl-pixel-art` is a junction to it for Claude Code. Same files, one copy.
- `PXL` = `node "<project>/.agents/skills/pxl-pixel-art/bin/pxl.js"`.
- Keep the checkout unchanged: no art, outputs, feedback, installs or caches inside it.
  Never apply `edit` or `check --fix` that would modify it; copy the source into the thread instead.
- When running upstream examples or reading references, pass `--out` to a directory in the
  current thread.
- Write upstream's `FEEDBACK.md` lines to `<project>/docs/pxl-feedback.md`.

## Windows / PowerShell

- The shell is PowerShell. Quote paths. Pass `edit` JSON as a single-quoted argument or a
  JSON file in the thread. Variables do not persist between tool calls.

## Pi and Antigravity only

- Do not launch `claude`, `codex` or `agy`, or run upstream model-study scripts.
  Upstream model rankings, prices and effort names do not apply.
- Claude's Agent tool and fork pipeline are not available. Work as one agent unless the user
  agrees to parallel workers that actually exist.

## Review

- After `shot`, read the PNG it printed. For animation, inspect a contact sheet and give the
  user the GIF; do not claim to have watched motion from stills.
- Start `serve` only when wanted; stop the process you started.

## Updating upstream

Only when the user asks: check `git -C .agents/skills/pxl-pixel-art status`; if there are
local changes, stop and ask. Then `pull --ff-only`, re-read `SKILL.md`, run a small render
with `--out` outside the checkout, and report incompatibilities. `LOCAL.md` is git-ignored
upstream, so pulls do not touch it.
