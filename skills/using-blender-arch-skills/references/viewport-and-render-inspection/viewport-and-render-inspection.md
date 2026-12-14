---
name: viewport-and-render-inspection
description: Performs systematic visual verification of Blender architectural scenes using Blender MCP viewport captures, orthographic cutaways, clay passes, and preview renders to catch visual defects invisible in Python code. Use after every modeling, material, lighting, or camera change.
---

# Viewport & Render Inspection

## Overview

In 3D architecture, **seeing is verifying**. A `bpy` script can pass syntax and bounding-box checks while still placing a window frame backward, clipping a curtain through a radiator, blowing out highlights, or framing a camera into a wall. This skill establishes a disciplined visual QA loop using `blender-copilot` MCP tools.

## When to Use

- After completing any phase or spatial slice in `incremental-scene-building`.
- After applying PBR materials, UV unwraps, or lighting setups.
- Before approving cameras or launching high-resolution final renders.

## Process

1. **Capture the Standard 4-Pass Architectural Proof Set:**
   - **Pass 1 — Top-Down Plan Cutaway:** Temporarily hide ceiling/roof collection via `execute_code` (`bpy.data.collections["..."].hide_viewport = True` — note `scene_set_visibility` operates per `object_name`, not collection), set orthographic top view (`viewport_set_view`), capture `get_viewport_screenshot`. Verify layout, circulation widths, door swings, and furniture spacing.
   - **Pass 2 — Wireframe / Solid Shading Check:** Set `viewport_set_shading` to `SOLID` (with cavity/overlays as helpful) from isometric angle. Spot z-fighting, inverted faces, or misaligned walls.
   - **Pass 3 — Clay Lighting Pass:** Override materials or inspect in neutral clay under Cycles preview (`render_still` at low samples `32–64`, `adaptive_threshold = 0.05`) from each hero camera. Judge shadow hierarchy, light leaks, and composition without texture distraction.
   - **Pass 4 — Material / Cycles Preview Pass:** Render hero cameras with full PBR shaders and `AgX` (`render_still`). Inspect albedo balance, roughness catchlights, wood grain orientation, glass transparency, and vertical lines.
2. **Inspect Close-Up Junctions:** Focus (`viewport_focus_object`) on critical junctions (countertop-to-wall, baseboard-to-door-casing, furniture feet on rug/floor, window sill) and capture screenshots.
3. **Log Concrete Visual Findings:** Record every defect with exact object name, camera angle, and required fix — never wave away minor clipping or floating artifacts.

## Common Rationalizations

- *"The math in `build.py` is exact, so I don't need to take a screenshot."* → Rotation order, local vs. world origin offsets, and shader node glitches are invisible in code until you look at the rendered pixels.
- *"One isometric viewport screenshot is enough."* → Isometric views hide floating legs, tilted camera verticals, ceiling light leaks, and interior lighting exposure.

## Red Flags

- Declaring a scene or fix complete without inspecting at least one fresh `get_viewport_screenshot` or `render_still`.
- Judging interior lighting solely from `SOLID` or `MATERIAL` viewport shading instead of Cycles/EEVEE render preview.

## Verification

- Top-down plan cutaway + all hero camera screenshots captured and reviewed.
- Zero unexplained floating objects, clipping, light leaks, or camera obstructions remain.
