# Orthographic side view

Use only when the user requests this composition. Apply the same criteria to reference prompts and direct drawing.
Change only the projection, not the style, lighting, color count, resolution, or subject.

## Prompt

> Draw the scene from the side like a side-scrolling background, as if the camera were infinitely far away and zoomed in.
> Use orthographic projection. Objects of the same size and orientation must appear the same size on screen regardless of depth.
> Lines that are parallel in space must stay parallel on screen. Road edges and building edges must not narrow with distance
> or converge toward a vanishing point. Show depth through overlap, color, and light.

## Review and correction

- Do identical windows or columns shrink with distance? Do parallel road edges or eaves converge?
- Side faces, top faces, and diagonals are fine if they are consistent with orthographic projection.
- If a generated reference still shows perspective, identify the affected area when showing the render. Follow the [review workflow](../WORKFLOW.md) before correcting it.
- Make **one correction at most, using the same tool**: "Preserve the rest of the design and lighting. In [area], make only [the spacing of parallel lines / the size of repeated objects] uniform."
  Check again, show the result, and report any remaining discrepancies. Wait before generating anything else.
