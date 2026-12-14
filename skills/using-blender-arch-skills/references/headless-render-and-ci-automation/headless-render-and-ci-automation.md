---
name: headless-render-and-ci-automation
description: Automates headless Blender execution (blender -b --python and execute_script_headless) for reproducible scene rebuilds, automated geometry QA gates, batch multi-camera rendering, and turntable generation. Use when setting up unattended renders or automated quality checks.
---

# Headless Render & CI Automation

## Overview

Professional architectural pipelines do not rely on a human clicking "Render Image" on 12 cameras one by one. Using headless Blender (`blender -b` and `blender-copilot`'s `execute_script_headless` / `execute_script_on_file`), you can rebuild scenes deterministically, run `verify_scene.py` as a hard quality gate, and batch-render every camera overnight.

## When to Use

- Rendering multiple hero cameras, clay passes, or lighting variations in batch.
- Verifying that `build_all.py` rebuilds the entire architectural scene cleanly without GUI dependencies.
- Generating automated turntables (`scene_setup_turntable`) or walkthrough animations (`render_animation`).

## Process

1. **Guarantee Headless-Safe `bpy` Scripts:**
   - Eliminate viewport-dependent `bpy.ops` calls (use `bmesh` and data-API per `references/blender-mcp-and-bpy-patterns.md`).
   - Explicitly configure Cycles GPU device (`OPTIX`/`CUDA`/`HIP`/`METAL` with safe CPU fallback) and `render.use_persistent_data = True` in the render script.
2. **Create a Two-Stage Automated Pipeline (`scripts/pipeline.py`):**
   - **Stage 1 — Rebuild & QA Gate:** Run `build_all.py` followed by `verify_scene.py` via `blender -b --factory-startup --python scripts/pipeline.py` (or `execute_script_headless`). Exit with non-zero code (`sys.exit(1)`) if any geometric, grounding, or hygiene assertion fails — never waste GPU hours rendering a broken scene.
   - **Stage 2 — Batch Camera Render:** Iterate over all cameras in `06_CAMERAS` (excluding plan/utility cameras unless requested), set `scene.camera = cam`, write versioned output paths (`renders/<version>/<cam_name>.png` or `.exr`), and log per-camera render duration.
3. **Support Preview vs. Production Modes:**
   - Pass CLI flags after `--` (e.g., `--mode preview` → `50%` resolution, `64` samples, `0.05` adaptive threshold; `--mode final` → `100%` resolution, `384` samples, `0.01` threshold, `OPENIMAGEDENOISE`).
4. **Verify End-to-End in Preview Mode First:** Run a fast low-res headless pass across all cameras to confirm framing, filenames, and zero errors before launching a multi-hour production batch.

## Common Rationalizations

- *"I'll launch the 4K 512-sample batch right away without a preview pass."* → A single misplaced camera or forgotten hidden ceiling wastes hours of GPU compute. Always run a fast preview pass first.

## Red Flags

- Headless render scripts that swallow Python exceptions instead of exiting non-zero.
- Scripts that depend on `bpy.context.area` or `bpy.context.region` (always `None` in `-b` background mode).

## Verification

- `blender -b` / `execute_script_headless` runs `verify_scene.py` cleanly and outputs all expected camera frames to disk.
- Render times and output paths are logged for every camera.
