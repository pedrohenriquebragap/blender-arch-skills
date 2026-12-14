---
name: arch-planning-and-phasing
description: Breaks an architectural specification into dependency-ordered Blender modeling, scripting, material, lighting, and rendering phases with clear acceptance criteria. Use once ARCH_SPEC.md is approved and before building geometry in Blender.
---

# Architectural Planning & Phasing

## Overview

Building an architectural scene in random order (e.g., placing furniture before finalizing wall thicknesses, or tweaking final shaders before lighting is set) creates endless rework. This skill breaks `ARCH_SPEC.md` into a strict, dependency-ordered build plan (`ARCH_PLAN.md`) modeled on real architectural construction sequencing.

## When to Use

- `ARCH_SPEC.md` is approved and you are ready to sequence the build.
- A project spans multiple rooms, floors, or complex parametric `bpy` modules.
- You want to identify which `bpy` modules can be authored in parallel before sequential Blender execution.

## Process

1. **Read `ARCH_SPEC.md` and `ARCH_STANDARDS.md`** (if present).
2. **Sequence Tasks into Canonical Architectural Phases:**
   - **Phase 0 — Scene Bootstrap & Coordinate Grid:** `METRIC` 1:1, `AgX`, collections `00_ENV`..`06_CAMERAS`, `coords.py` constants.
   - **Phase 1 — Structural Shell (`01_STRUCTURE`):** Slabs, structural columns/beams, exterior & interior walls with exact thicknesses, roof slab/structure.
   - **Phase 2 — Envelope & Openings (`02_ENVELOPE`):** Cut window/door openings, install frames, jambs, sills, mullions, glazing panes, doors + hardware.
   - **Phase 3 — Architectural Detailing & Fixed Millwork (`03_MILLWORK`):** Baseboards, ceiling shadow gaps (*tabica*)/drop ceilings, stairs + guardrails, kitchen/bath cabinetry, countertops, sinks/faucets, recessed lighting niches.
   - **Phase 4 — Furniture, Textiles & Editorial Staging (`04_FURNITURE`):** Primary hero furniture, rugs, curtains, secondary seating, curated decor/botanicals (grounded & collision-checked).
   - **Phase 5 — PBR Materials & UVs:** Apply `Principled BSDF` v2 shaders, real-world UV scaling, wood grain alignment, tile grout/bump, PolyHaven textures.
   - **Phase 6 — Lighting & Cameras (`05_LIGHTING`, `06_CAMERAS`):** Clay lighting pass first (sky/HDRI + practicals with Kelvin hierarchy), then 2-point perspective hero cameras (`X = 90°`, `shift_y`).
   - **Phase 7 — QA, Optimization & Delivery:** Automated `verify_scene.py`, art-direction polish, Cycles optimization, final renders/exports.
3. **Define Each Task Atomically:** Include target collection, Python module / MCP tools, exact metric inputs, and verification gate (assertion + viewport screenshot).
4. **Save `ARCH_PLAN.md`** in the project root and confirm the build order.

## Common Rationalizations

- *"Let's add materials and lights while modeling the first wall so it looks nice."* → Tuning materials under unfinished lighting or before all walls enclose the room produces wrong exposure and albedo values.
- *"We can do the entire house in one giant Python script."* → Monolithic scripts are fragile and impossible to iterate cleanly. Split by architectural phase/module.

## Red Flags

- Furniture or lighting scheduled before structural shell and openings are verified.
- Tasks lacking explicit metric acceptance criteria or visual verification steps.

## Verification

- `ARCH_PLAN.md` covers Phases 0–7 in dependency order.
- Every task names its target collection, builder module/MCP tool, and verification gate.
- Plan aligns 1:1 with `ARCH_SPEC.md` and `references/definition-of-done.md`.
