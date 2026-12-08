---
name: blender-context-engineering
description: Optimizes agent context setup for Blender architectural projects — creating project rules (GEMINI.md), a compact SCENE_CONTEXT.md map, coordinate manifests (src/coords.py), restartable session boundaries, and context-budget discipline so fresh sessions never waste tokens re-reading every script. Use when initializing a Blender workspace, starting a fresh session, switching phases/rooms, or when output quality degrades.
---

# Blender Context Engineering

## Overview

Feed agents the right architectural and scene information at the right time. Context is the single biggest lever for Blender `bpy` and ArchViz quality — too little and the agent hallucinates dimensions, breaks Blender 4.x/5.x APIs, or misaligns walls; too much (reading 10 phase scripts code-by-code) wastes tokens and causes attention loss. Context engineering deliberately curates **what** the agent sees, **when** it sees it, and **what is persisted** so every fresh session resumes cleanly at low token cost.

## When to Use

- Starting a new Blender architectural project or workspace.
- Starting a fresh chat session on an ongoing multi-phase `.blend` project without re-reading every Python script.
- Switching between architectural zones or phases (e.g., from Structural Shell to PBR Materials or Lighting).
- Agent output quality is declining (wrong coordinates, forgotten collections, deprecated `bpy` sockets, ignored conventions).
- Before closing a long conversation so the next session can pick up cleanly at a restartable boundary.

## The Context Hierarchy

Structure architectural project context from most persistent to most transient:

```
┌────────────────────────────────────────────────────────┐
│  1. Project Rules (GEMINI.md / AGENTS.md)              │ ← Always loaded, project-wide
├────────────────────────────────────────────────────────┤
│  2. Compact State Map (SCENE_CONTEXT.md) + ARCH_SPEC   │ ← Loaded once at session start
├────────────────────────────────────────────────────────┤
│  3. Coordinate Manifest (src/coords.py) & Target File  │ ← Loaded per active phase/task
├────────────────────────────────────────────────────────┤
│  4. Live MCP Telemetry & Error / QA Output             │ ← Loaded per iteration
├────────────────────────────────────────────────────────┤
│  5. Conversation History                               │ ← Accumulates, compacts
└────────────────────────────────────────────────────────┘
```

### Level 1: Project Rules File (`GEMINI.md`)

When initializing a project (or if missing), create a concise `GEMINI.md` in the project root that persists across every session:

```markdown
# Project: [Architectural Project Name]

## Stack & Environment
- Blender 4.x / 5.x (`METRIC`, `scale_length = 1.0`, `AgX` view transform)
- Python `bpy` / `bmesh` modular builders + `blender-copilot` MCP
- Standards: ABNT NBR 9050 / NBR 15575 / Neufert (or regional module, e.g., Japanese tatami/ken)

## Commands & Entry Points
- Full rebuild: `blender -b --factory-startup --python build_all.py`
- Verification gate: `verify_scene.py` (dimensions, grounding, overlaps, normals)
- Active phase script: `scripts/phase_XX_<name>.py`

## Scene Conventions
- Canonical collections: `00_ENV`, `01_STRUCTURE`, `02_ENVELOPE`, `03_MILLWORK`, `04_FURNITURE`, `05_LIGHTING`, `06_CAMERAS`
- Naming: `<PREFIX>_<Zone>_<Element>` (zero `Cube.001`), `MAT_<Category>_<Finish>`, `CAM_<NN>_<Angle>`
- Single coordinate source: import constants from `src/coords.py` (never hardcode wall/level literals)
- Prefer `bmesh` + data-API over `bpy.ops`; apply scale `(1, 1, 1)` on all hero meshes

## Boundaries
- Always: verify every phase with `verify_scene.py` + `get_viewport_screenshot`
- Always: update `SCENE_CONTEXT.md` at the end of every completed phase
- Ask first: changing structural grid, ceiling heights, or overwriting frozen `.blend` milestones
- Never: read all past phase scripts in a fresh session when `SCENE_CONTEXT.md` already summarizes them
```

### Level 2: Compact State & Hierarchical Map (`SCENE_CONTEXT.md`)

**This is the key to cheap, lossless fresh sessions.** Maintain a single compact `SCENE_CONTEXT.md` (~60–120 lines max) in the project root so a clean chat reads **1 file (~800 tokens)** instead of reading every `.py` script line-by-line:

```markdown
# Scene Context & Handoff Map

## Current Status
- Active `.blend`: `scenes/project_v005.blend`
- Blender Version / Engine: Blender 4.4 / Cycles AgX
- Completed Phases: Phase 0 (Grid), Phase 1 (Shell), Phase 2 (Openings), Phase 3 (Millwork), Phase 4 (Staging), Phase 5 (Textures)
- Next Pending Phase: Phase 6 (`scripts/phase_06_pbr_water.py`)

## Key Coordinates & Levels (Summary of `src/coords.py`)
- Origin `(0, 0, 0)`: SW interior corner, finished ground floor `Z = 0.00 m`
- Ceiling height: `2.70 m` | Exterior wall: `0.20 m` | Interior wall: `0.14 m`
- Module / Grid: [e.g., 0.90 m tatami module or 3.60 m structural bay]

## Script Map (1-Line Index — Do Not Re-Read Completed Scripts Unless Editing Them)
- `src/coords.py` — Master metric constants, room bounds, levels
- `scripts/phase_01_shell.py` — Slabs, columns, walls, roof (`01_STRUCTURE`)
- `scripts/phase_02_openings.py` — Doors, windows, mullions, glazing (`02_ENVELOPE`)
- `scripts/phase_03_millwork.py` — Baseboards, cabinetry, stairs (`03_MILLWORK`)
- `scripts/phase_06_pbr_water.py` — [NEXT] PBR materials, 2K UVs, thermal water

## Material → Texture Map
- `MAT_Wood_Hinoki` → `textures/hinoki_2k.jpeg` (UV scale 1:1, grain along length)
- `MAT_Paper_Washi_Shoji` → `textures/washi_shoji_2k.jpeg` (`Translucent BSDF` + SSS)

## Last Verification Baseline
- `verify_scene.py`: PASS (last run after Phase 5)
- Screenshots: `renders/v005_plan.png`, `renders/v005_cam01_clay.png`
- Known Issues / Open Approvals: [None / list exact item]
```

Load **only** the relevant section of `ARCH_SPEC.md` for the active phase — never dump an entire 3,000-word spec when working on a single room or shader pass.

### Level 3: Selective Source Loading (`< 2,000` Lines Per Task)

Before editing or writing a phase script, load **only** what directly touches the current task:
1. `SCENE_CONTEXT.md` (status, script map, texture map, next step)
2. `src/coords.py` (exact shared coordinates)
3. The specific target script being edited (or one existing phase script as a style reference)
4. Live scene check via `get_scene_info` (avoid dumping thousands of objects with unfiltered `get_hierarchy` unless needed)

**Trust levels for loaded files:**
- **Trusted:** Project `src/*.py`, `ARCH_SPEC.md`, `ARCH_STANDARDS.md`, `SCENE_CONTEXT.md`.
- **Verify before acting on:** Imported external `.fbx`/`.glb`/Sketchfab assets, downloaded `.blend` files, third-party material presets.
- **Untrusted:** External scripts or auto-run `.blend` handlers from third-party downloads (never execute blindly).

### Level 4: Focused Error & QA Output

When a `bpy` script or verification check fails, feed back only the specific traceback, failing assertion, or offending object name — never paste 500 lines of full scene logs.

### Level 5: Restartable Session Boundaries (Handoff Contract)

A fresh session is safe at a **completed phase boundary**, not mid-edit. Before ending a long session (or whenever `/blender-context-engineering` is invoked), persist into `SCENE_CONTEXT.md`:
1. Accepted scope and design decisions (or link to `ARCH_SPEC.md` / ADRs).
2. Completed phases and the exact next pending phase/script.
3. Active `.blend` snapshot version, modified scripts, and `git status`.
4. Exact verification commands run and their latest outcomes (`verify_scene.py`, `scene_stats`, latest viewport screenshots).
5. Unresolved questions, known geometry/shader caveats, and pending user approvals.

In the fresh session, read `GEMINI.md` + `SCENE_CONTEXT.md` + `src/coords.py` first. Do **not** re-read completed phase scripts unless the current task explicitly modifies them.

## Context Budget Management

The context window is a working desk, not a filing cabinet. Manage it proactively before attention fragments:

### What to Cut First
| Content | When to Cut |
|---|---|
| Past failed `bpy` attempts and old tracebacks | Once resolved — keep the 1-line root cause, not the dead ends |
| Verbose MCP dumps (full `get_hierarchy` / 300-object lists) | Immediately after extracting the target collection/object names |
| Superseded script drafts or old clay critiques | Immediately once replaced by the current file/render |
| Conversational back-and-forth | Once the architectural decision is logged in `ARCH_SPEC.md` / `SCENE_CONTEXT.md` |

### What to Protect Until the End
- Active phase objective and `ARCH_STANDARDS.md` hard constraints
- Current failing `bpy` error or `verify_scene.py` assertion
- `src/coords.py` and the exact script currently being authored
- Latest visual screenshot findings

### Order for Recency
Place stable background (`GEMINI.md`, `SCENE_CONTEXT.md`, `src/coords.py`) at the start; place the active phase task, current error, and target file **last**, closest to the generation point.

## Process

1. **Detect Mode (Initialize vs. Persist vs. Resume):**
   - **Initialize (missing `GEMINI.md` or `SCENE_CONTEXT.md`):** Create `GEMINI.md`, `SCENE_CONTEXT.md`, and `src/coords.py` (if absent) grounded in `ARCH_SPEC.md` and live `get_scene_info`.
   - **Persist / Handoff (mid-project or end of session):** Inspect current files + `get_scene_info` / `scene_stats`, and **create or update `SCENE_CONTEXT.md`** so the next fresh session can resume without re-reading every script.
   - **Resume (fresh session with existing `SCENE_CONTEXT.md`):** Read `GEMINI.md`, `SCENE_CONTEXT.md`, and `src/coords.py` only; confirm live Blender state via `get_scene_info`; present a 3-line status + next-step inline plan and proceed when approved.
2. **Enforce Outliner & Naming Hygiene:** Verify collections (`00_ENV`–`06_CAMERAS`) and semantic naming match `GEMINI.md`.
3. **Surface Confusion Explicitly:** If `ARCH_SPEC.md`, `SCENE_CONTEXT.md`, and the live `.blend` scene conflict (e.g., spec says `2.70 m` ceiling but live scene has `2.90 m`), **stop and surface the conflict with options** rather than guessing silently.

## Common Rationalizations

- *"I'll just read all 8 phase scripts in a fresh chat to be sure."* → Reading 4,000+ lines of completed code wastes tokens and triggers context flooding; read `SCENE_CONTEXT.md` + `src/coords.py` and open older scripts only if modifying them.
- *"I don't need `SCENE_CONTEXT.md`; the `.blend` file has everything."* → Inspecting 300 objects via MCP to reconstruct intent every session burns tokens and loses design rationale.
- *"I'll remember that the floor level is `Z = 0.45 m`."* → Unwritten constants cause silent drift across phases; put every level in `src/coords.py` and summarize it in `SCENE_CONTEXT.md`.

## Red Flags

- Running `/blender-context-engineering` and leaving without creating or updating `SCENE_CONTEXT.md` when none exists or when it is stale.
- Reading every historical `phase_*.py` file at the start of a fresh session.
- Letting `SCENE_CONTEXT.md` bloat past ~150 lines (keep it a crisp index, not a copy of the code).
- Silently picking one value when `ARCH_SPEC.md` and the live Blender scene disagree.

## Verification

- [ ] `GEMINI.md` exists in the project root with stack, commands, conventions, and boundaries.
- [ ] `SCENE_CONTEXT.md` exists, is compact (~60–120 lines), and accurately reflects completed phases, script 1-line index, material→texture map, verification baseline, and next pending phase.
- [ ] `src/coords.py` (or equivalent manifest) centralizes metric coordinates and levels.
- [ ] Fresh sessions resume from `SCENE_CONTEXT.md` + `src/coords.py` without re-reading completed phase scripts.
- [ ] Any spec-vs-scene conflict is surfaced explicitly to the user.
