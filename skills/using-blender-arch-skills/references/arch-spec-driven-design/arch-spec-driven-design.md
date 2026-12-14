---
name: arch-spec-driven-design
description: Creates a structured architectural specification (ARCH_SPEC.md) covering spatial program, exact metric dimensions, structural grid, material palette, lighting mood, camera list, and boundaries before modeling in Blender. Use at the start of any new architectural project, room build, or significant design change (delta spec).
---

# Architectural Spec-Driven Design

## Overview

`ARCH_SPEC.md` is the single source of truth for an architectural Blender project — the digital equivalent of an executive architectural drawing set + finish schedule. Every `bpy` script, MCP operation, and QA assertion derives its coordinates and expectations from this document.

## When to Use

- Starting any new Blender architectural project, interior room, facade, or building.
- Evolving an existing modeled scene with a significant scope change (write a **delta spec** `ARCH_SPEC-<slug>.md` without overwriting the baseline spec).

## Process

1. **Check for Existing `ARCH_SPEC.md`:**
   - If absent: author a full `ARCH_SPEC.md`.
   - If present and modifying an existing design: author a focused delta spec (`ARCH_SPEC-<change-slug>.md`) listing only added/modified rooms, dimensions, or materials.
2. **Phase 0 — Spatial Capability Map (Multi-Room / Multi-Floor Projects):**
   - Define the shared world coordinate origin `(0, 0, 0)` (e.g., southwest interior corner at ground finished floor `Z = 0.00 m`).
   - List each zone/module, its bounding coordinates `(X_min..X_max, Y_min..Y_max, Z_min..Z_max)`, and build dependency order.
3. **Author All Six Core Sections of `ARCH_SPEC.md`:**
   - **1. Program & Architectural Intent:** Typology, style, target editorial mood, applicable codes (ABNT NBR 9050 / NBR 15575 / Neufert).
   - **2. Metric Room & Structural Schedule:** Exact dimensions (m), wall thicknesses, slab thicknesses, ceiling heights, door/window rough openings (width × height × sill height), stair rise/run.
   - **3. Material & Finish Palette:** Semantic material IDs (`MAT_Floor_Oak_Chevron`, `MAT_Wall_Plaster_WarmWhite`), albedo/roughness intent, wood grain/tile orientation.
   - **4. Lighting & Camera Shot List:** Solar orientation/time of day, practical fixtures (Kelvin + lumen/watt intent), named cameras (`CAM_01_Hero_Living`, `CAM_02_Kitchen_Island`) with focal length and eye-level height.
   - **5. Scene Architecture & `bpy`/MCP Strategy:** Collection structure (`00_ENV`..`06_CAMERAS`), Python module layout, asset sourcing strategy (parametric `bpy` vs. PolyHaven/Sketchfab).
   - **6. Verification Criteria & Boundaries:** Dimensional tolerances, required visual proofs, and explicit **Always / Ask First / Never** boundaries.
4. **Confirm with the User** before writing geometry scripts or mutating Blender.

## Common Rationalizations

- *"I'll keep the room coordinates in my head while writing `build.py`."* → Implicit coordinates cause off-by-15cm wall overlaps, misaligned doors, and untestable geometry.
- *"A spec is too formal for an interior study."* → Even a concise 40-line `ARCH_SPEC.md` prevents 90% of alignment and proportion bugs.

## Red Flags

- Ambiguous dimensions (*"large window"*, *"spacious island"*) instead of exact metric values (`2.40 × 2.10 m`, `2.60 × 1.00 × 0.90 m`).
- Missing world origin definition `(0, 0, 0)` or unstated wall thickness.
- Overwriting an existing `ARCH_SPEC.md` during an incremental change instead of creating a delta spec.

## Verification

- `ARCH_SPEC.md` exists in the project root with all six sections populated in SI Metric (`m`).
- World origin, structural thicknesses, openings, material IDs, and camera shot list are unambiguous.
- User has approved `ARCH_SPEC.md` prior to Phase 0 scene setup.
