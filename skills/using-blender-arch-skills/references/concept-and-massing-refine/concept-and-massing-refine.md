---
name: concept-and-massing-refine
description: Refines raw architectural ideas into coherent spatial zoning, circulation diagrams, massing studies, and material direction through structured divergent and convergent design exploration. Use when an architectural concept is still vague or when testing volumetric alternatives before detailed modeling.
---

# Concept & Massing Refinement

## Overview

Before modeling baseboards, cabinetry, and PBR shaders, professional architects validate **massing, proportion, zoning, and natural light**. This skill guides rapid divergent-to-convergent concept exploration in Blender using clean volumetric blockouts (clay massing) before committing to detailed construction.

## When to Use

- The spatial layout or building massing is not yet settled.
- Multiple zoning alternatives exist (e.g., L-shaped vs. island kitchen, double-height void vs. loft mezzanine, courtyard vs. linear pavilion).
- The user wants to explore volumetric proportions, solar orientation, or visual axes before detailing.

## Process

1. **Define Design Drivers:** Identify the 3 primary architectural forces: site/solar orientation, circulation flow, and hero visual axis (the money shot).
2. **Diverge (2–3 Distinct Spatial Options):** Propose 2–3 meaningfully different layout/massing schemes — not cosmetic variations — detailing trade-offs in circulation, natural light, sightlines, and structural clarity.
3. **Rapid Clay Massing Study (Optional in Blender):**
   - Create a dedicated temporary collection (`99_MASSING_STUDY`).
   - Block out simple metric volumes (walls, slabs, major furniture footprints, window apertures) using `bpy`/`bmesh` with neutral matte clay (`#C8C4BC`, roughness `0.85`).
   - Test solar penetration with `set_sky_texture` (Nishita Sky) at morning, noon, and late afternoon.
   - Capture top-down orthographic plan + eye-level clay screenshots via `viewport_set_view` and `get_viewport_screenshot`.
4. **Converge & Stress-Test:** Evaluate against human-scale ergonomics (`references/spatial-compliance-checklist.md`), sightlines, and structural logic. Lock the chosen scheme.
5. **Transition to Spec:** Record the locked spatial zoning and key dimensions in `ARCH_SPEC.md` (`arch-spec-driven-design`).

## Common Rationalizations

- *"Let's model full detailed furniture right away to see if the layout works."* → Detailing before validating massing and circulation wastes hours when the layout shifts.
- *"One layout idea is enough."* → Comparing at least two spatial options exposes circulation bottlenecks and better sightlines immediately.

## Red Flags

- Adding textures, plants, or decorative props during a massing study.
- Approving a layout without checking top-down circulation paths and door swing clearances.

## Verification

- Chosen spatial zoning, main visual axis, and volumetric proportions are explicitly approved by the user.
- Circulation widths and key clearances pass preliminary Neufert / ABNT NBR 9050 checks.
- Massing decisions are captured in `ARCH_SPEC.md`.
