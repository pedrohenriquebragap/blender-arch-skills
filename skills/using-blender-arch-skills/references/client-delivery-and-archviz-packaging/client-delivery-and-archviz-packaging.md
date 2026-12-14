---
name: client-delivery-and-archviz-packaging
description: Prepares final Blender architectural projects for client presentation or production handoff — pre-delivery multi-persona QA gate, packed textures, high-res EXR/PNG stills, clay/wireframe proofs, glTF/FBX/USD exports, and frozen rollback archives. Use before presenting or delivering any architectural project.
---

# Client Delivery & ArchViz Packaging

## Overview

Shipping a professional architectural visualization project is more than saving a PNG on the Desktop. It requires a disciplined pre-delivery quality gate, clean self-contained asset packaging, consistent editorial naming, and a frozen archive snapshot so any future client revision can be reproduced cleanly.

## When to Use

- Preparing final renders, `.blend` files, or 3D exports (`glTF`/`FBX`/`USD`) for client presentation or team handoff.
- Running the `/deliver` parallel fan-out gate (`arch-scene-reviewer`, `structural-integrity-auditor`, `scene-qa-engineer`).

## Process

1. **Run the Pre-Delivery Quality Gate (`/deliver`):**
   - Execute parallel specialist audits (`arch-scene-reviewer`, `structural-integrity-auditor`, `scene-qa-engineer`) plus art-direction (`archviz-art-director`) and spatial-compliance (`spatial-compliance-auditor`) checks.
   - Verify every item in `references/definition-of-done.md`.
   - Any Critical finding blocks delivery (`NO-GO`) until resolved.
2. **Freeze & Self-Contain the `.blend` Master:**
   - Purge orphan data-blocks (`scene_cleanup`).
   - Verify zero missing textures (`bpy.data.images`), then pack all external resources (`bpy.ops.file.pack_all()`) for portable delivery.
   - Save the frozen milestone file (`delivery/<project>_v1.0_master.blend`) and tag the matching Git commit for `src/*.py`.
3. **Assemble the Client Delivery Package (`delivery/<project>_v1.0/`):**
   - `01_FINALS/` — Full-resolution hero stills (16-bit PNG or EXR + sRGB PNG web-ready copies, clearly named `01_Living_Hero.png`, `02_Kitchen_Island.png`).
   - `02_CLAY_AND_PLANS/` — Top-down orthographic cutaway plan + neutral clay proofs demonstrating geometry and lighting integrity.
   - `03_3D_EXPORTS/` — Requested real-time/CAD interchange files (`io_export_gltf`, `io_export_fbx`, `io_export_usd`) verified by re-importing into a blank Blender scene to confirm scale, normals, and materials.
   - `04_DOCS/` — Updated `ARCH_SPEC.md`, room/material schedules, camera/lighting sheet, and `scene_report.json`.
4. **Document Rollback & Revision Plan:** Record the frozen `.blend` version, Git tag, and exact headless command to re-render any camera on client feedback.

## Common Rationalizations

- *"I'll just send the `.blend` file without packing textures — they're on my C: drive."* → Unpacked local paths turn the entire architectural project neon magenta on any other machine.
- *"I exported the glTF, no need to re-import and check it."* → Exported files frequently suffer flipped normals, missing roughness maps, or 100x scale bugs unless round-trip verified.

## Red Flags

- Delivering renders with unresolved P0/Critical geometry, z-fighting, or tilted-vertical defects.
- Missing clay/plan verification proofs or unpacked external textures.
- No frozen `.blend` archive or Git tag matching the delivered stills.

## Verification

- `/deliver` produces an explicit `GO` decision with zero unresolved Critical blockers.
- All packed `.blend`, final stills, exports, and schedules exist in `delivery/<project>_v1.0/` and have been verified.
