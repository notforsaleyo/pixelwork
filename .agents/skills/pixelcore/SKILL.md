---
name: pixelcore
description: Use when the user names pixelcore (core) or requests a pixel art background driven by lighting such as moonlight, warm windows, indirect light, shadows, or reflections. Builds and renders scenes in WebGL2 rather than applying a lighting filter to an existing PNG.
---

# pixelcore (core)

Read the [bundled skill](../../../.agents/upstream/pixelcore/skills/pixelcore/SKILL.md).
If the checkout is missing, point to the [installation instructions](../../../docs/bolt-core.md).
The [project workflow](../../../docs/WORKFLOW.md) and the user's time and iteration limits take precedence. Do not delay user review of a full render to meet an upstream time budget. Do not start a production timer for an installation check.

Set these variables in each new PowerShell session from the project root. All bundled skill paths are relative to the actual directory `$S`.
On Windows, use Vulkan: with Chrome's default Direct3D 11 backend, compiling the scene shaders can exceed the 30-second capture timeout.

```powershell
$S = (Resolve-Path '.agents/upstream/pixelcore/skills/pixelcore').Path
$env:CHROME = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
$env:PX_GPU = 'vulkan'
```

- Create the working directory inside the thread. For example, to start a still background, run `node "$S/scripts/new-project.mjs" <new-directory> --kind still --size 480x270`.
- In the working directory, set `$env:PX_PORT` to the port printed by the command. Even `shot.mjs` can start a server automatically. When done, stop only the server you started with `node "$S/scripts/serve.mjs" --stop --port $env:PX_PORT`.
- Use PNG without FFmpeg. For a sequence, pass a directory instead of a file to `record.mjs` with `--out`.
- See `assets/gallery/source/` and `assets/gallery/made-with-engine/` for engine renders. The images in `assets/gallery/generated/` are image model references.
