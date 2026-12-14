---
name: scene-review-and-quality
description: Conducts a thorough five-axis architectural scene and bpy script review covering dimensional accuracy, topology & detailing, scene organization, material/lighting realism, and render performance. Use before milestone sign-off, merging bpy script changes, or presenting renders.
---

# Scene Review & Quality

## Overview

Professional architectural studios never ship a scene directly from the modeler to the client without a structured Technical Director review. This skill guides a rigorous five-axis audit of both the `.blend` scene and its `bpy` codebase.

## When to Use

- Completing a major phase in `ARCH_PLAN.md`.
- Reviewing a `bpy` script diff or PR before merging.
- Checking a `.blend` scene before client presentation or final high-res rendering.

## Process

1. **Load the Baseline:** Read `ARCH_SPEC.md`, `ARCH_STANDARDS.md`, and `references/definition-of-done.md`.
2. **Gather Scene Evidence:** Run `get_scene_info`, `get_hierarchy`, `scene_stats`, `verify_scene.py`, and inspect viewport/render screenshots from plan cutaway + hero cameras.
3. **Evaluate All Five Axes:**
   - **Axis 1 — Dimensional & Spatial Accuracy:** Metric 1:1 units, exact room/opening/millwork dimensions, grounded furniture (`±2 mm`), applied scale `(1, 1, 1)`.
   - **Axis 2 — Topology, Detailing & Modifiers:** Manifold geometry, outward normals, zero z-fighting, micro-bevels (`1–5 mm`), baseboards/shadow gaps, window mullions, cabinet reveals (`2–3 mm`), clean modifier order.
   - **Axis 3 — Scene Architecture & `bpy` Quality:** Canonical collections (`00_ENV`–`06_CAMERAS`), semantic naming (zero `Cube.001`), modular parametric scripts, idempotency.
   - **Axis 4 — Material & Lighting Realism:** Physically plausible `Principled BSDF` v2 albedo (`0.03–0.85`) and roughness variation, real-world UV scale and wood grain direction, Kelvin lighting hierarchy, `AgX` color management, 2-point perspective cameras (`X = 90°`).
   - **Axis 5 — Render & Viewport Performance:** Linked instancing for repeated assets, polycount & VRAM within budget, Cycles adaptive sampling + OIDN + light paths configured properly.
4. **Categorize Findings:** Label every issue **Critical** (blocks sign-off), **Required** (must fix before delivery), **Optional**, or **Nit**, citing the exact object/camera/script line and concrete fix.
5. **Emit Verdict:** `APPROVE` (zero Critical/Required issues) or `REQUEST CHANGES`.

## Common Rationalizations

- *"The hero render looks decent from one angle, so the scene is fine."* → A single angle hides unapplied scales, floating furniture in adjacent rooms, messy Outliners, and broken geometry that fails on the next camera.

## Red Flags

- Reviewing `bpy` scripts without inspecting actual Blender viewport/render screenshots.
- Approving a scene with Critical issues or unverified dimensions.

## Verification

- All five axes explicitly evaluated with concrete evidence.
- Every Critical/Required finding includes an actionable `bpy` or Blender MCP fix.
