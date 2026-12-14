---
name: arch-standards-and-constraints
description: Establishes an architectural project's written quality contract (ARCH_STANDARDS.md) with explicit dimensional tolerances, ergonomic floors, polycount/VRAM budgets, and render targets, and guards against silently weakening them. Use when setting up project standards or preventing quality shortcuts during a Blender build.
---

# Architectural Standards & Constraints

## Overview

Without a written quality contract, AI agents quietly lower the bar under complexity: skipping baseboards, leaving unapplied scales, ignoring 80 cm door clearances, or turning down render quality without asking. This skill establishes `ARCH_STANDARDS.md` up front and acts as a **floor guard** throughout the project.

## When to Use

- Starting a professional architectural project where no `ARCH_STANDARDS.md` exists yet.
- The user wants strict enforcement of ABNT NBR 9050 / Neufert clearances, polycount/VRAM limits, or photorealism standards.
- An agent has been taking shortcuts (missing bevels, unverified dimensions, messy Outliner).

## Process

1. **Interview or Propose Studio Defaults** across six quality dimensions:
   - **Dimensional Precision:** `METRIC` 1:1, `±5 mm` structure, `±2 mm` millwork, `±2 mm` grounding contact, applied scale `(1, 1, 1)` mandatory.
   - **Spatial Ergonomics & Code Floor:** ABNT NBR 9050 (accessible doors `>= 0.80 m`, corridors `>= 0.90–1.20 m`, turning circle `1.50 m`), Blondel stairs (`63–64 cm`), Neufert room clearances (`references/spatial-compliance-checklist.md`).
   - **Architectural Detailing Floor:** Real wall/slab thickness (zero single-plane walls), micro-bevels (`1–5 mm`) on all hero hard edges, baseboards, ceiling shadow gaps, window mullions, cabinet reveals (`2–3 mm`).
   - **Geometry & Performance Budget:** Zero non-manifold/inverted normals/z-fighting; interior `<= 3M` tris / exterior `<= 8M` tris; linked instancing for all repeated assets; hero textures `<= 4K`, secondary `<= 2K`.
   - **Lighting & Render Contract:** `AgX` view transform, 2-point perspective cameras (`X = 90°`), Cycles adaptive sampling (`<= 0.015` final) + OIDN `RGB_ALBEDO_NORMAL`, calibrated Kelvin hierarchy.
   - **Verification & Hygiene Contract:** Canonical collections (`00_ENV`..`06_CAMERAS`), semantic naming, automated `verify_scene.py`, and mandatory `get_viewport_screenshot` proof per phase.
2. **Write `ARCH_STANDARDS.md`** in the project root.
3. **Enforce the Floor Guard:** Never weaken a threshold, comment out a `verify_scene.py` assertion, or skip a visual check to "get to green." Any exception requires explicit user approval and a logged rationale in `ARCH_STANDARDS.md`.

## Common Rationalizations

- *"The bevel modifier is slowing things down, I'll remove it."* → Use lower segment count (`2–3`) or bevel only hero edges within budget rather than reverting to razor-sharp CG boxes.
- *"Let's loosen the overlap assertion tolerance to 5 cm so QA passes."* → Never relax assertions to hide clipping geometry; fix the geometry.

## Red Flags

- Silencing or deleting assertions in `verify_scene.py`.
- Switching from `AgX` or disabling shadow rays/bounces in a way that breaks physical realism without approval.
- Leaving `Cube.001` objects or unapplied scales in a "completed" phase.

## Verification

- `ARCH_STANDARDS.md` exists in the project root with concrete numeric thresholds for all six dimensions.
- `verify_scene.py` enforces the numeric rules from `ARCH_STANDARDS.md`.
