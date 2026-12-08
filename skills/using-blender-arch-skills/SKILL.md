---
name: using-blender-arch-skills
description: Discovers and routes architectural Blender skills across the full project lifecycle from client brief to photorealistic delivery. Use at the start of any Blender architectural session or when deciding which skill or workflow applies to the modeling, scripting, lighting, or review task at hand.
---

# Using Blender Arch Skills

## Overview

`blender-arch-skills` enforces studio-grade architectural discipline for AI agents working in Blender with Python (`bpy` / `bmesh`) and Blender MCP (`blender-copilot`). Every architectural task maps to a concrete skill with explicit steps, anti-rationalization guards, and visual + geometric verification.

## When to Use

- Starting a new architectural modeling, interior design, facade, or ArchViz session in Blender.
- Picking up an existing `.blend` scene or `bpy` project after a break.
- Deciding which workflow, persona, or checklist applies before executing Blender operations.

## Process

1. **Classify the User's Intent** against the 6-phase architectural lifecycle:
   - **Define:** `client-brief-interview` → `concept-and-massing-refine` → `arch-spec-driven-design`
   - **Plan:** `arch-standards-and-constraints` → `arch-planning-and-phasing`
   - **Build:** `incremental-scene-building`, `procedural-bpy-architecture`, `interior-and-facade-composition`, `verification-driven-modeling`, `blender-context-engineering`, `reference-and-code-grounded-design`, `adversarial-design-review`
   - **Verify:** `viewport-and-render-inspection`, `scene-debugging-and-recovery`
   - **Review:** `scene-review-and-quality`, `scene-and-script-simplification`, `structural-and-geometry-integrity`, `render-and-viewport-optimization`, `spatial-accessibility-and-ergonomics`, `archviz-art-direction-auditing`
   - **Deliver:** `blend-versioning-and-git-workflow`, `headless-render-and-ci-automation`, `asset-migration-and-blender-upgrades`, `arch-documentation-and-design-log`, `scene-telemetry-and-render-logging`, `client-delivery-and-archviz-packaging`
2. **Read the Matching `SKILL.md` First:** Never improvise or skip directly to `execute_code` if a skill applies.
3. **Establish Scene Ground Truth:** Before modifying any Blender scene, inspect it with `get_scene_info` and `get_hierarchy` to verify units (`METRIC`, `1.0`), collections, and existing objects.
4. **Enforce Definition of Done:** Consult `references/definition-of-done.md` before declaring any phase or deliverable complete.

## Common Rationalizations

- *"It's just one room, I don't need a spec or plan."* → Unplanned rooms end up with colliding doors, wrong counter heights, and floating furniture. Run `arch-spec-driven-design` (even a concise 1-page spec) first.
- *"The Python script succeeded without errors, so it's done."* → Python success proves zero syntax errors, not architectural correctness. Always verify with `get_viewport_screenshot` and dimensional assertions.
- *"I'll clean up the Outliner and apply scales later."* → Unapplied scales corrupt bevels, modifiers, and UV density immediately. Enforce hygiene from object #1.

## Red Flags

- Running `execute_code` to create geometry before confirming metric units and coordinates.
- Skipping visual inspection after modifying walls, millwork, lighting, or cameras.
- Mixing unverified guessed dimensions with real-world architectural elements.

## Verification

- Confirm the selected skill(s) match the current lifecycle phase.
- Confirm `get_scene_info` has been read before any scene mutation.
- Confirm every completed phase ends with both geometric checks and visual screenshot proof.
