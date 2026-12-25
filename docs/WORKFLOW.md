# Scope and thread management

## Where to stop

References, artwork, animation, and game assets can each be requested separately. A reference is not a prerequisite for drawing.
Ask what the work is for only if the context does not tell you. When the user delegates a choice, make that choice without asking again.

**Review each full render with the user.** As soon as the whole image or animation is visible, show it, ask what the user thinks, and wait before revising, polishing, or moving to the next stage. For animation, start with a playable rough pass of the entire motion. Keep iterations short. Do not wait for a tool's suggested draft count or time budget before showing the work.

Skip these reviews only when the user explicitly asks you to finish in one pass, and only within the scope they specify. Delegating design choices or requesting several stages is not permission to skip review.

| Request | Where to stop |
| --- | --- |
| "Show me a reference first." | Show the reference and wait. "Let's use this one" selects that draft only. |
| "Turn this into pixel art." | Show the first full image and wait for feedback. Keep the editable source. |
| "Animate it falling and breaking." | Show the entire fall and impact in a rough animation, then wait for feedback before detailing it. Keep the editable source. |
| "Make a reference and a walk animation." | Review the reference with the user, then review the rough walk in motion before polishing it. |
| "Make game-ready assets." | Separate, pack, and export to the requested specifications inside the thread. Updating the canonical game files requires a separate request. |

Rendering a preview is part of making a draft. If a tool also generates sheets or engine files, do not package them for delivery or add them to the game unless the user requests that work.

## What to preserve

The current request takes precedence. For anything the user did not ask to change, follow the **approved artwork or draft, then thread decisions, then project preferences**, in that order.

- **Avoid black outlines and keep text out of the image.** This applies to references and pixel work. Do not remove text from approved artwork just to satisfy this default.
- Limit edits to the requested areas. For small adjustments needed to make the work function, preserve the composition and overall impression and mention the adjustments when showing the result. Ask before changing the core design.
- Use the [orthographic side-view prompt](prompts/side-scroller.md) **only when the user requests that composition**, for example, "like a side-scrolling background" or "completely flat, with no vanishing point." A game's genre alone is not a composition request.

### Decisions and experiments

- Unless the user specifies another scope, "Drop the outlines" applies to the current thread, not other threads. Make a rule project-wide only on explicit instruction or approval.
- "Let's try it without outlines" applies to that draft only. "Looks good. Enlarge the window" continues from that draft. Use the previous defaults for other images in the thread until the user says to use the new approach going forward.

## Choosing tools

If the user names a tool, use only that tool for production. Ask before adding or substituting another creation or retouching tool. Simple inspection and format conversion are exempt.
When no tool is specified, these are starting points, not a mandatory pipeline.

| Task | First choice |
| --- | --- |
| Generate or edit a reference | Use the official Codex CLI's built-in image tool via [codex-reference](../.agents/skills/codex-reference/SKILL.md). Ask before substituting if unavailable. |
| Characters and their motion, static props, pixel-level drawing or edits | pxl (`pxl-pixel-art`) |
| Backgrounds | pxl for shapes and layout; core (`pixelcore`) when lighting is central. Split the work only when necessary. |
| Collisions, falls, breakage, cloth, ropes, fluids | bolt (`pixelbolt-pixel-art`). Simulate the motion offline and bake it into frames. |
| Requested Godot integration | Consider bolt first, but use the current tool's output if it already suffices. |

Check that the chosen tool is installed. Apply only the relevant tool's instructions, subject to the review rule above.
If the user delegates tool choice and you depart from these defaults, briefly explain why.
Ask before switching tools if doing so would change the core visual effect or how the work can be edited later.

## Managing threads

- Create `README.md` first in a new thread. Re-read it on every visit to an existing thread, including any edits by the user.
- Keep all working files and references inside the thread. Do not create external thread indexes or references. Copy in any material needed from another thread or from `legacy/`.
- Modify `src/` only on request. First save the original in the thread's `ref/` directory.
- If `mise run backup` is available on this device, suggest it briefly when the user approves a draft or result, before a large rewrite or cleanup of thread files, and when wrapping up a thread session with changes. Do not run it unless the user agrees. Do not repeat a declined suggestion until the next such point.

| Path | What to keep |
| --- | --- |
| `README.md` | Record the subject and output specs, current thread decisions, the draft to continue from and its exceptions, and a list of results in separate sections. Mark experiments in the results list. |
| Production sources | Keep the current editable source for the chosen tool and instructions for reproducing the result. Clean up superseded code and intermediate files. |
| `ref/` | Sketches, original and edited references, and originals saved before edits. |
| `out/` | Regenerable output. Excluded from Git. |
| `results/NN-<name>/` | Versioned drafts shown to the user and any requested assets. Never overwrite or delete earlier results. |
