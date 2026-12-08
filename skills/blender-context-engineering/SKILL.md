---
name: blender-context-engineering
description: Structures Blender project state, world coordinate manifests, Outliner collections, naming conventions, and multi-session context so AI agents maintain architectural coherence across long builds. Use when initializing a Blender architectural workspace, switching rooms/phases, or resuming a multi-session project.
---

# Blender Context Engineering

## Overview

Long architectural builds span dozens of rooms, hundreds of objects, and multiple sessions. Without explicit spatial context engineering, agents lose track of wall coordinates, duplicate materials, or break existing lighting when adding a new room. This skill keeps the project's spatial mental model crisp, compact, and machine-readable.

## When to Use

- Starting a new architectural project workspace.
- Resuming a Blender project in a fresh session or handing off between modules.
- When the Outliner or script folder becomes noisy and agent accuracy starts degrading.

## Process

1. **Establish a Single Coordinate Manifest (`src/coords.py`):**
   - Centralize world origin `(0, 0, 0)`, floor levels (`Z_GROUND = 0.0`, `Z_FIRST_FLOOR = 3.05`), wall thicknesses (`T_EXT_WALL = 0.20`, `T_INT_WALL = 0.14`), ceiling heights, and room bounding boxes as typed Python constants imported by every builder module.
2. **Enforce Canonical Outliner Architecture:**
   - `00_ENV` (site, terrain, sky/HDRI helpers, surrounding context)
   - `01_STRUCTURE` (slabs, columns, beams, structural walls, roof)
   - `02_ENVELOPE` (exterior cladding, doors, windows, glazing, louvers, railings)
   - `03_MILLWORK` (baseboards, ceiling drops/shadow gaps, cabinetry, countertops, stairs, built-ins)
   - `04_FURNITURE` (loose furniture, rugs, curtains, decor, botanicals)
   - `05_LIGHTING` (architectural fixtures, area lights, IES spots, cove LEDs)
   - `06_CAMERAS` (named hero, detail, and orthographic plan cameras)
3. **Enforce Strict Semantic Naming:**
   - Objects: `<PREFIX>_<Zone>_<Element>[_<Index>]` (e.g., `STR_Living_Wall_North`, `MIL_Kitchen_Island_Top`, `FUR_Dining_Chair_01`).
   - Materials: `MAT_<Category>_<Finish>` (e.g., `MAT_Wood_Freijo_Matte`, `MAT_Stone_Travertine_Honed`).
   - Cameras: `CAM_<Number>_<Zone>_<Angle>` (e.g., `CAM_01_Living_Hero`, `CAM_99_Plan_Top`).
4. **Refresh Context at Session Start:**
   - Read `ARCH_SPEC.md`, `ARCH_STANDARDS.md`, and `src/coords.py`.
   - Query `get_scene_info` and `get_hierarchy` before issuing any write command.

## Common Rationalizations

- *"I'll remember that the kitchen wall is at X = 4.20 m."* → Never trust memory across turns; import `coords.KITCHEN_X_MAX`.
- *"Collection names don't matter for the final render."* → Clean collections are essential for clay overrides, ceiling cutaways, lighting isolation, and multi-session maintenance.

## Red Flags

- Hardcoded coordinate literals repeated across multiple `.py` files.
- Dumping all objects into the root `Scene Collection`.
- Starting edits in a resumed session without reading `get_hierarchy` and `src/coords.py`.

## Verification

- `src/coords.py` is the single source of truth for dimensions and levels.
- `get_hierarchy` shows all objects cleanly grouped under `00_ENV`–`06_CAMERAS` with semantic names.
