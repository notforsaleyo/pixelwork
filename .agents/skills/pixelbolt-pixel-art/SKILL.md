---
name: pixelbolt-pixel-art
description: Use when the user names Pixelbolt (bolt) or wants physical motion such as collisions, falls, breakage, joints, ropes, cloth, or fluids simulated offline and baked into pixel animation frames. Also supports requested Godot SpriteFrames and TileSet exports.
---

# Pixelbolt (bolt)

Read the [bundled skill](../../../.agents/upstream/Pixelbolt/skills/pixelbolt-pixel-art/SKILL.md).
If the checkout is missing, point to the [installation instructions](../../../docs/bolt-core.md). Do not substitute `npx ...@latest`.

Run PowerShell from the project root. Resolve the bundled skill's `examples/`, `docs/`, and schema paths relative to `$B`.

```powershell
$B = (Resolve-Path '.agents/upstream/Pixelbolt').Path
node "$B/bin/pixelbolt.js" help bodies
```

- Start with the relevant physics example in `examples/`: `crate-smash.bodies.json` for collisions and breakage, `lantern.bodies.json` for a hanging lantern, or `banner.bodies.json` for cloth.
- Edit the `.bodies.json` source inside the thread, not the upstream checkout. Use `compile` to create a frame recipe, then `validate` and `render --out <output-directory> --look` to check it. Keep the recipe too if you edit individual frames.
- The [project workflow](../../../docs/WORKFLOW.md) takes precedence over upstream draft counts. Show the first playable rough animation for user review before polishing it unless the user explicitly requests a one-shot pass.
- Do not copy automatically generated Godot files into the game. Playing back the frames requires neither runtime physics nor a plugin.
