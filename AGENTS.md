# Directories

```
src/       Canonical game files. Modify only at the user's request.
threads/   Work threads. One directory per thread.
legacy/    Archived work. Reference only; do not modify or run anything here.
docs/      Documentation.
```

# Starting work

- Before making art or animation, working in a thread, or editing `src/`, read the [shared workflow](docs/WORKFLOW.md).
  Re-read the thread's `README.md` every time. Start a new thread by creating its `README.md`.
- There is no fixed production sequence. Stop at the requested deliverable. Choosing a draft does not authorize asset production or game integration.
- After each full render, show it to the user, ask for feedback, and wait. For animation, show the rough motion before polishing the art. Skip review only when the user explicitly requests a one-shot pass.
- Use the tool the user names. Read only the skills needed for this task.
  Default to [codex-reference](.agents/skills/codex-reference/SKILL.md) for generating and editing references.
  For direct pixel work, consider pxl first for characters, core for lighting-driven backgrounds, and bolt for physical motion.
- Do not create a thread for a simple image generation test. Do not apply pixel production skills to references or tests, even if they look like pixel art.

# Editing images

- Only when the user wants to edit an image themselves, run `mise run edit "<image path>"` from the project root. It opens this computer's image editor, set as `imageEditor` in `~/.pi/agent/local-apps.json`. If it is not set, ask the user.
