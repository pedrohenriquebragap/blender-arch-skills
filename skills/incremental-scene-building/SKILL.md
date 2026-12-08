---
name: incremental-scene-building
description: Builds Blender architectural scenes incrementally in thin, verifiable spatial slices using bpy and Blender MCP, with geometric checks, viewport visual proof, and incremental savepoints after each slice. Use when implementing any multi-element room, building, or architectural phase from ARCH_PLAN.md.
---

# Incremental Scene Building

## Overview

Attempting to generate an entire architectural interior or house in one massive 1,500-line Python script almost always fails: a subtle coordinate bug in wall #2 cascades into misaligned doors, floating cabinets, and broken lighting. This skill enforces **thin, verifiable spatial slices** — build one architectural layer, verify it geometrically and visually, save a checkpoint, then proceed.

## When to Use

- Executing tasks from `ARCH_PLAN.md` (Phases 0–7).
- Adding a new room, facade elevation, staircase, or millwork assembly to an existing `.blend` scene.
- Anytime a modeling task touches more than 2–3 objects or collections.

## Process

1. **Inspect Current Scene State:** Run `get_scene_info` and `get_hierarchy` to confirm active collections, metric units, and existing object coordinates.
2. **Scope a Thin Spatial Slice:** Limit each iteration to one coherent architectural assembly (e.g., *North & East structural walls + openings*, *Kitchen island cabinetry + countertop*, *Living room seating group*).
3. **Implement Idempotently (`bpy` / MCP):**
   - Put geometry code in its dedicated module (e.g., `src/structure.py`, `src/millwork_kitchen.py`).
   - Clear only the slice's owned objects/collection before rebuilding so re-runs never create `.001` duplicates (`references/blender-mcp-and-bpy-patterns.md`).
   - Execute via `execute_code` or targeted `blender-copilot` MCP tools.
4. **Verify Immediately (Before Moving On):**
   - Run `measure_dimensions`, `measure_overlap`, or `verify_scene.py` for the slice.
   - Frame the slice (`viewport_focus_object` / `viewport_set_view`) and capture `get_viewport_screenshot`.
   - Inspect the screenshot for floating parts, clipping, inverted faces, or wrong proportions.
5. **Checkpoint:** Save an incremental `.blend` snapshot and commit the updated `bpy` script before starting the next slice.

## Common Rationalizations

- *"Let me finish all 5 rooms first, then I'll take a screenshot."* → Delaying visual checks hides compounding alignment errors until they are expensive to untangle.
- *"I'll just tweak this one cabinet manually in the viewport instead of updating the script."* → Manual viewport tweaks that aren't reflected in `bpy` break reproducibility on the next rebuild.

## Red Flags

- Writing >300 lines of untested `bpy` geometry code before executing and inspecting in Blender.
- Advancing to furniture or materials while structural openings or wall alignments still have gaps.
- Ignoring duplicate `.001` objects left behind by non-idempotent script re-runs.

## Verification

- Every spatial slice has passing dimensional/grounding assertions.
- Viewport screenshot captured and inspected for the slice.
- Scene re-builds cleanly from scripts without `.001` duplication.
