---
name: scene-telemetry-and-render-logging
description: Instruments Blender architectural scenes and headless build/render pipelines to log polycounts, linked instancing ratios, texture VRAM, render durations, and scene health reports. Use when monitoring large architectural builds, diagnosing performance regressions, or tracking milestone readiness.
---

# Scene Telemetry & Render Logging

## Overview

You cannot manage what you do not measure. As an architectural scene grows from structural shell to fully staged interior + landscaping, silent regressions creep in: one imported olive tree adds 1.8M triangles, a duplicated 8K rug texture doubles VRAM, or a light-bounce tweak triples render time. This skill establishes automated scene telemetry (`references/scene-diagnostics-checklist.md`).

## When to Use

- After each major build phase (especially Phase 4 furniture/staging and Phase 5–6 materials/lighting).
- Inside headless build and batch render scripts (`scripts/pipeline.py`).
- When diagnosing why a scene suddenly slowed down or ran out of VRAM.

## Process

1. **Generate an Automated `scene_report.json` via `bpy` / MCP:**
   - Combine `scene_stats`, `analyze_scene`, and a lightweight `bpy` telemetry script (`scripts/scene_telemetry.py`) logging:
     - Blender version, unit system, color management (`AgX`).
     - Object counts per collection (`00_ENV`–`06_CAMERAS`).
     - Total triangles/faces and **Top-10 heaviest mesh data-blocks**.
     - Linked instancing ratio (total mesh objects vs. unique `bpy.data.meshes`).
     - Count of objects with unapplied/negative scale and count of orphan data-blocks.
     - Texture inventory (`bpy.data.images`: resolution, packed/linked/missing status, estimated uncompressed VRAM MB).
2. **Log Render Benchmarks per Camera:**
   - In batch render scripts, record wall-clock start/end time, engine, device, resolution, samples, adaptive threshold, and output path for each camera.
3. **Compare Against `ARCH_STANDARDS.md` Budgets:**
   - Emit clear `WARN` / `FAIL` alerts whenever triangle count, texture resolution, missing images, or render time crosses project thresholds.

## Common Rationalizations

- *"I'll only check polycount if Blender crashes."* → Catching a 2M-triangle potted plant at Phase 4 takes 30 seconds; diagnosing an out-of-VRAM crash during an overnight final render wastes hours.

## Red Flags

- Zero visibility into which asset is consuming most triangles or VRAM.
- Running multi-camera batch renders without logging per-camera render duration and settings.

## Verification

- `scene_report.json` (or structured `scene_stats` output) generated and reviewed against `ARCH_STANDARDS.md` budgets.
- Per-camera render telemetry logged for milestone renders.
