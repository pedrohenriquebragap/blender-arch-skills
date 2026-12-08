---
name: arch-documentation-and-design-log
description: Maintains architectural design documentation — Architectural Design Records (ADRs), room/dimension schedules, material finish schedules, and lighting sheets — and keeps them synchronized with the live Blender scene. Use when documenting design decisions, updating specs after client changes, or preparing handoff docs.
---

# Architectural Documentation & Design Log

## Overview

In professional architecture, drawings and schedules must match what is actually built. When a kitchen island grows by 20 cm or a floor changes from travertine to engineered oak in Blender, undocumented drift confuses clients, collaborators, and future AI sessions. This skill keeps project documentation concise, structured, and synchronized with the `.blend` scene.

## When to Use

- Recording significant architectural or technical trade-offs (e.g., *why* a wall moved, *why* Nishita Sky was chosen over HDRI, *why* a ceiling dropped to `2.65 m`).
- Generating or updating room dimension tables, material schedules, and camera/lighting sheets for client handoff.
- Detecting and fixing drift between `ARCH_SPEC.md` and the actual Blender scene.

## Process

1. **Maintain Lightweight Architectural Design Records (`docs/decisions/ADR-NNN-<slug>.md`):**
   - Record: **Context**, **Decision**, **Metric/Visual Impact**, **Alternatives Considered**, and **Consequences** (keep under 40 lines each).
2. **Generate Scene-Derived Schedules Directly via `bpy` (Never Hand-Copy):**
   - Write a small `bpy` export helper (`scripts/export_schedules.py`) that queries the live `.blend` scene to output:
     - **Room & Object Dimension Schedule** (exact world bounding-box `L × W × H` in meters).
     - **Material Finish Schedule** (`MAT_*` name, base color/texture, roughness, assigned object count).
     - **Camera & Lighting Sheet** (camera name, focal length `mm`, `shift_y`, location/eye-level `Z`; light name, type, power `W`, Kelvin temperature).
3. **Detect Documentation Drift:**
   - Compare live scene dimensions and materials against `ARCH_SPEC.md` during `/review` and `/deliver`. Flag and resolve every mismatch — either update the scene to match the spec or record an approved delta spec.
4. **Keep `README.md` Actionable:** Include Blender version required, how to run `build_all.py`, how to run `verify_scene.py`, and how to trigger headless batch renders.

## Common Rationalizations

- *"The `.blend` file is the documentation."* → Nobody can review dimensions, lighting temperatures, or design rationale by clicking through 200 Outliner objects.

## Red Flags

- `ARCH_SPEC.md` listing a `2.80 m` ceiling while the actual Blender scene has `2.60 m`.
- Hand-typed material or camera tables that were never updated after Phase 6 polish.

## Verification

- `ARCH_SPEC.md`, `ARCH_STANDARDS.md`, and generated schedules match live Blender scene measurements.
- Key architectural/technical decisions are captured in concise ADRs.
