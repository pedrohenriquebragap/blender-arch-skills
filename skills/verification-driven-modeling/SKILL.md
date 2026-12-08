---
name: verification-driven-modeling
description: Drives Blender architectural modeling with automated bpy geometric assertions, dimensional checks, grounding tests, and overlap verification using a red-green-refactor and Prove-It loop. Use when modeling parametric architecture, fixing geometry/alignment bugs, or verifying spatial clearances.
---

# Verification-Driven Modeling

## Overview

In professional architectural scripting, visual intuition alone misses 1 cm wall offsets, 3 mm floating chair legs, and non-manifold boolean cuts. This skill applies Test-Driven Development (TDD) to 3D architecture: write automated `bpy` geometric assertions (`verify_scene.py`) alongside or before modeling, and use the **Prove-It pattern** for every geometry bug.

## When to Use

- Building parametric architectural components (walls, stairs, doors, cabinetry, structural grids).
- Fixing any reported geometric, alignment, grounding, clearance, or overlap defect.
- Verifying a room or building against `ARCH_SPEC.md` and `ARCH_STANDARDS.md`.

## Process

1. **Define Concrete Geometric Assertions First** (using `references/verification-patterns.md`):
   - **Units & Hygiene:** `METRIC`, `scale_length == 1.0`, `AgX`, applied scale `(1, 1, 1)`.
   - **Envelope & Dimensions:** `assert_dimensions()` against `ARCH_SPEC.md` (`±5 mm` structure, `±2 mm` millwork).
   - **Grounding:** `assert_grounded()` verifying `min_z == host_floor_z` within `±2 mm`.
   - **Clearances & Ergonomics:** `measure_distance` / bounding-box gaps verifying door widths (`>= 0.80 m`), kitchen aisles (`>= 1.10 m`), Blondel stairs (`0.63–0.64 m`).
   - **Zero Collisions & Mesh Quality:** `measure_overlap` and `mesh_quality_check` (zero non-manifold edges, outward normals).
2. **Red → Green → Refactor (For New Parametric Components):**
   - Write the `verify_*.py` assertions for the component's exact spec.
   - Implement the `bpy` / `bmesh` builder.
   - Run `verify_*.py` via `execute_code` / `execute_script_headless` until 100% green.
   - Capture `get_viewport_screenshot` to confirm visual quality matches geometric truth.
3. **Prove-It Pattern (For Geometry Bugs):**
   - First write a failing assertion reproducing the bug (e.g., asserting the dining table leg touches `Z = 0.015 m` rug top, watching it fail at `Z = 0.042 m`).
   - Fix the root cause in the parametric builder.
   - Re-run the assertion to prove it passes, then capture a close-up screenshot.

## Common Rationalizations

- *"I can see in the viewport that the sofa is on the floor."* → Perspective views hide 1–3 cm floating gaps or sunken legs that look terrible in final Cycles shadows.
- *"Writing assertions for 3D geometry takes too long."* → A 25-line `verify_scene.py` runs in <0.2 seconds and catches regressions every time you edit a script.

## Red Flags

- Claiming a geometry bug is fixed without reproducing it first and verifying the fix quantitatively.
- Relaxing tolerances (e.g., `tol=0.10`) to make failing assertions pass.
- Running `verify_scene.py` against un-evaluated `obj.bound_box` without `depsgraph` when modifiers (`Solidify`, `Array`, `Bevel`) are active.

## Verification

- `verify_scene.py` exists and exits cleanly with zero failed assertions.
- Every bug fix is backed by a regression assertion in `verify_scene.py` + close-up screenshot proof.
