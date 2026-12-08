---
name: procedural-bpy-architecture
description: Designs clean, modular, parametric Python (bpy and bmesh) architectural component APIs for walls, openings, stairs, cabinetry, roofs, and facades with deterministic coordinates. Use when authoring reusable Blender Python architectural builders or structuring a multi-module Blender codebase.
---

# Procedural `bpy` Architecture

## Overview

Professional Blender architectural scripting treats Python (`bpy` / `bmesh`) like a parametric BIM/CAD toolkit — not throwaway macro dumps. Well-designed `bpy` modules make it effortless to resize a room, change ceiling height, swap a door width, or rebuild an entire house headlessly in seconds.

## When to Use

- Writing Python (`bpy` / `bmesh`) scripts to generate architectural geometry, materials, or lighting.
- Structuring a multi-file Blender project (`coords.py`, `materials.py`, `structure.py`, `millwork.py`, `build_all.py`).
- Creating reusable parametric builders (walls with openings, Blondel stairs, kitchen cabinets, window frames, louver arrays).

## Process

1. **Design Clean Module Boundaries:**
   - `src/coords.py` — Pure data constants (levels, thicknesses, room bounds, tolerances). Zero `bpy` side effects on import.
   - `src/geom_utils.py` — Pure `bmesh` helpers (`create_box_bmesh`, `add_bevel_and_weighted_normal`, `assign_box_uv`, `link_to_collection`, `instance_mesh`).
   - `src/materials.py` — Idempotent PBR material factory (`get_or_create_pbr_material(...)`) using Blender 4.x/5.x `Principled BSDF` sockets.
   - `src/arch_*.py` — Domain builders (`arch_shell.py`, `arch_openings.py`, `arch_millwork.py`, `arch_furniture.py`, `arch_lighting.py`, `arch_cameras.py`).
   - `build_all.py` — Orchestrator running phases in dependency order + `verify_scene.py`.
2. **Enforce Parametric Function Signatures:**
   - Accept explicit metric parameters (meters) and target collection — never rely on implicit viewport selection (`bpy.context.active_object`) or cursor location (`scene.cursor.location`).
   - Return the created `bpy.types.Object` (or list of objects) so callers can compose, parent, or assert on them cleanly.
3. **Prefer `bmesh` + Data-API Over `bpy.ops`:**
   - Construct vertices/faces in `bmesh` at final metric size (`scale = (1, 1, 1)` baked in), call `bmesh.ops.recalc_face_normals`, compute real-world box UVs, and link directly to the target collection.
   - Avoid `bpy.ops.mesh.primitive_*` in tight loops (slow, poll-sensitive, breaks in headless mode).
4. **Guarantee Idempotency & Clean Booleans:**
   - Every phase clears only its own collection before rebuilding.
   - Boolean cutters extend `>= 0.02 m` beyond host wall faces on both sides, use `solver = 'EXACT'`, and are hidden or removed cleanly after applying/evaluating.

## Common Rationalizations

- *"Using `bpy.ops.mesh.primitive_cube_add` + `bpy.ops.transform.resize` is faster to write."* → It leaves unapplied scales, depends on viewport context, slows down exponentially with object count, and fails unpredictably in headless mode.

## Red Flags

- Functions that mutate `bpy.context.selected_objects` or rely on `bpy.ops.object.mode_set` unnecessarily.
- Monolithic 1,000+ line `build.py` files mixing coordinates, shaders, furniture, and render settings.
- Non-idempotent scripts that spawn `Wall.001`, `Wall.002` on re-run.

## Verification

- Running `build_all.py` twice in a row produces the exact same object count, names, and coordinates.
- Running `build_all.py` via `execute_script_headless` succeeds with zero context/poll errors.
- `verify_scene.py` passes all dimensional and hygiene checks.
