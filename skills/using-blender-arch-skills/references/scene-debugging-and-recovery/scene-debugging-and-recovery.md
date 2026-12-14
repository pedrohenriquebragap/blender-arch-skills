---
name: scene-debugging-and-recovery
description: Guides systematic root-cause debugging for Blender architectural scenes and bpy scripts — fixing broken booleans, z-fighting, black renders, UV stretching, fireflies, Cycles crashes, and bpy context errors. Use whenever a Blender build, script, shader, or render behaves unexpectedly.
---

# Scene Debugging & Recovery

## Overview

Randomly tweaking shader sliders, flipping modifiers, or re-running booleans without diagnosing the root cause compounds scene corruption. This skill enforces a disciplined **observe → hypothesize → isolate → fix → prove** workflow for Blender geometry, shaders, lighting, and Python (`bpy`) failures.

## When to Use

- A `bpy` script throws an exception (`RuntimeError: Operator ... poll() failed`, `KeyError` on shader socket, `AttributeError` on Blender 4.x/5.x API).
- A boolean cut leaves missing faces, spikes, or fails silently.
- Renders come out black, washed out, full of fireflies, or show dark striped z-fighting artifacts.
- Textures look stretched, rotated 90°, or missing (magenta pink).

## Process

1. **Save a Recovery Snapshot First:** Before destructive debugging experiments, save the current `.blend` state.
2. **Collect Ground-Truth Evidence:**
   - For `bpy` errors: capture full traceback + `bpy.app.version_string` + active context/mode.
   - For visual/render defects: capture `get_viewport_screenshot` / `render_still`, inspect `get_object_info`, `mesh_quality_check`, `render_get_settings`, and `analyze_scene`.
3. **Match Against High-Frequency Blender Root Causes:**
   - **Black Render:** Camera inside a wall/ceiling mesh; world background strength `0`; glass window blocking shadow rays without `Light Path -> Is Shadow Ray -> Transparent BSDF`; active camera set to wrong object; `clip_start`/`clip_end` clipping the room.
   - **Magenta/Pink Surfaces:** Missing external image texture path (`bpy.data.images` file not found or unpacked).
   - **Z-Fighting (Black Stripes/Flicker):** Coplanar overlapping faces (e.g., floor finish at `Z = 0.0` sharing exact plane with structural slab top `Z = 0.0`). Offset finish layer or trim host.
   - **Broken Boolean:** Coplanar cutter face aligned exactly with wall face; non-manifold host mesh; inverted normals; `FAST` solver instead of `EXACT`. Extend cutter `>= 0.02 m` past both wall faces and recalculate normals.
   - **Weird Bevel / Uneven Solidify / Stretched UVs:** Unapplied non-uniform object scale (`scale != (1,1,1)`). Apply scale or bake metric dimensions in `bmesh`.
   - **Fireflies / Extreme Noise in Cycles:** Glass caustics enabled (`caustics_reflective/refractive`), zero indirect clamping (`sample_clamp_indirect = 0`), tiny high-intensity mesh lights, or un-clamped HDRI sun.
   - **`bpy.ops` `poll()` Failure:** Operator requires a specific 3D Viewport context or Edit Mode that doesn't exist in headless/MCP execution. Replace with `bmesh` / data-API (`references/blender-mcp-and-bpy-patterns.md`).
4. **Apply the Minimal Root-Cause Fix** in the source `bpy` script (not just a transient viewport tweak).
5. **Prove the Fix:** Re-run `verify_scene.py` (with a new regression check for the bug) and capture a fresh screenshot confirming resolution.

## Common Rationalizations

- *"I'll just crank Cycles samples to 4096 to hide the fireflies."* → Fix the root cause (architectural glass shadow ray bypass, indirect clamping, proper light size) so 256 samples renders clean.
- *"I'll hide the broken boolean wall and put a new cube over it."* → Never bury broken geometry; fix the mesh cleanly.

## Red Flags

- Guessing at 5 settings simultaneously instead of isolating one cause at a time.
- Fixing a defect manually in Blender without updating the `bpy` script that generated it.

## Verification

- Root cause is explicitly named and explained.
- Fix is verified by both automated check (`verify_scene.py` / `mesh_quality_check`) and fresh visual proof (`get_viewport_screenshot` / `render_still`).
