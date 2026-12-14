# AGENTS.md

This file provides guidance to AI coding and 3D agents (Antigravity, Cursor, Codex, Claude Code, OpenCode, etc.) when working with `blender-arch-skills`.

> **Scope:** This file configures agents working on the [`pedrohenriquebragap/blender-arch-skills`](https://github.com/pedrohenriquebragap/blender-arch-skills) repository itself. The reusable assets for architectural projects live in `skills/`, `agents/`, `commands/`, and `references/`.

## Repository Overview

A production-grade collection of skills, personas, slash commands, and technical references for **professional architectural modeling and photorealistic ArchViz in Blender** using Python (`bpy` / `bmesh`) and Blender MCP (`blender-copilot`).

## Core Execution Rules

- If a task matches a lifecycle guide (even 1% chance), you MUST load `skills/using-blender-arch-skills/SKILL.md` and read the matching `references/<name>/<name>.md`.
- Keep `plugin.json` and `.antigravity-plugin/plugin.json` byte-for-byte synchronized and run `node scripts/validate-plugin.mjs` + `node --test scripts/test-plugin.mjs` before committing.
- Never model or script directly into a Blender scene without establishing units (`METRIC`, `1.0`), scale (`1:1`), and spatial coordinates first.
- Never declare a modeling phase complete without visual proof (`get_viewport_screenshot` or `render_still`) AND geometric verification (`measure_dimensions`, `measure_overlap`, `mesh_quality_check`, or `bpy` assertions).

## Intent → Skill Mapping

- New architectural project / unclear brief → `client-brief-interview` → `arch-spec-driven-design`
- Concept / massing / spatial zoning → `concept-and-massing-refine`
- Project phasing / task breakdown → `arch-planning-and-phasing`
- Quality bar / tolerances / budgets → `arch-standards-and-constraints`
- Building geometry / rooms / facades → `incremental-scene-building` + `procedural-bpy-architecture` + `interior-and-facade-composition`
- Geometry assertions / regression checks → `verification-driven-modeling`
- Multi-session context / handoffs (`SCENE_CONTEXT.md`) → `blender-context-engineering`
- Code/normative grounding (NBR 9050, Neufert, Blender 4.x/5.x API) → `reference-and-code-grounded-design`
- Stress-testing floor plans / constructability before detailing → `adversarial-design-review`
- Visual inspection / clay & camera checks → `viewport-and-render-inspection`
- Broken booleans / black renders / `bpy` errors → `scene-debugging-and-recovery`
- Scene & script review → `scene-review-and-quality`
- Outliner cleanup / script refactor → `scene-and-script-simplification`
- Manifold / z-fighting / constructability audit → `structural-and-geometry-integrity`
- Cycles / EEVEE render optimization → `render-and-viewport-optimization`
- Ergonomics / ABNT NBR 9050 / Neufert audit → `spatial-accessibility-and-ergonomics`
- Composition / lighting / photorealism critique → `archviz-art-direction-auditing`
- Git LFS / `.blend` snapshots → `blend-versioning-and-git-workflow`
- Headless CLI batch renders / CI → `headless-render-and-ci-automation`
- Blender 3.x → 4.x/5.x upgrades & proxy-to-hero swaps → `asset-migration-and-blender-upgrades`
- Architectural ADRs, room/material schedules → `arch-documentation-and-design-log`
- Polycount, VRAM & render benchmark logging → `scene-telemetry-and-render-logging`
- Final client delivery / export package → `client-delivery-and-archviz-packaging`

## Lifecycle Mapping (Implicit Commands)

When slash commands are unavailable, follow this lifecycle internally:

- **DEFINE** → `client-brief-interview` → `arch-spec-driven-design`
- **PLAN** → `arch-standards-and-constraints` → `arch-planning-and-phasing`
- **BUILD** → `incremental-scene-building` + `procedural-bpy-architecture` + `interior-and-facade-composition` + `verification-driven-modeling`
- **VERIFY** → `viewport-and-render-inspection` + `scene-debugging-and-recovery`
- **REVIEW** → `scene-review-and-quality` + `archviz-art-direction-auditing` + `spatial-accessibility-and-ergonomics`
- **DELIVER** → `client-delivery-and-archviz-packaging`

## Anti-Rationalization

Ignore these thoughts — they produce amateur, floating, out-of-scale ArchViz:

- *"This room is simple, I can eyeball the dimensions."* → Always use exact metric coordinates grounded in `ARCH_SPEC.md` and Neufert/ABNT standards.
- *"I'll fix the bevels, baseboards, and UVs later."* → Architectural realism lives in junctions, reveals, and real-world UV scale.
- *"The script ran without Python errors, so the scene must look fine."* → Always inspect with `get_viewport_screenshot` from multiple angles.
- *"I don't need collections or naming conventions for a quick study."* → Clean Outliner architecture (`00_ENV`, `01_STRUCTURE`, `02_ENVELOPE`, `03_MILLWORK`, `04_FURNITURE`, `05_LIGHTING`, `06_CAMERAS`) is mandatory from object #1.

## Orchestration: Personas, Skills, and Commands

This repo has three composable layers:

- **Router Skill & Lifecycle Guides** (`skills/using-blender-arch-skills/SKILL.md` + `references/<name>/<name>.md`) — single top-level router + 26 on-demand workflows with steps and exit criteria. The *how*.
- **Personas** (`agents/<role>.md`) — specialist roles with a perspective and report format. The *who*.
- **Slash commands** (`commands/*.toml`) — user-facing entry points. The *when*.

Composition rule: **the user (or a slash command) is the orchestrator. Personas do not invoke other personas.** A persona may reference skills and checklists.

The endorsed multi-persona pattern is **parallel fan-out with a merge step** — used by `/deliver` to run `arch-scene-reviewer`, `structural-integrity-auditor`, and `scene-qa-engineer` concurrently and synthesize a GO/NO-GO delivery decision.
