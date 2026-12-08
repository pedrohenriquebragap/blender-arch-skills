# Multi-Agent Orchestration Patterns for Blender Architectural Projects

How to coordinate specialist personas and subagents cleanly without conflicting edits to the live Blender scene.

## Golden Rule of Blender Concurrency

**Blender's live `.blend` scene is a single-writer resource.** Never let two subagents call `execute_code` or mutate the same live Blender scene concurrently — they will race on selection state, transforms, and undo history.

- **Read/Audit Fan-Out (Safe in Parallel):** Multiple specialist personas can inspect scripts, `ARCH_SPEC.md`, `scene_report.json`, and rendered screenshots concurrently.
- **Modular Script Authoring (Safe in Parallel):** Multiple subagents can write separate, non-overlapping Python `bpy` module files (e.g., `modules/kitchen_millwork.py`, `modules/living_furniture.py`, `modules/lighting_rig.py`) that a single orchestrator later imports and executes sequentially into Blender.

## Endorsed Patterns

### 1. Pre-Delivery Fan-Out (`/deliver`)
- **Orchestrator:** Main agent (invoked by `/deliver`).
- **Parallel Workers:**
  - `arch-scene-reviewer` (5-axis scene & script quality)
  - `structural-integrity-auditor` (constructability, manifold, z-fighting, backup safety)
  - `scene-qa-engineer` (dimensional assertions, grounding, headless rebuild, visual proof)
- **Merge Step:** Main agent deduplicates findings, resolves blockers, checks art direction & compliance, and emits a single `GO / NO-GO` decision.

### 2. Multi-Room Modular Pipeline
- **Phase 0 (Coordinator):** Establishes `ARCH_SPEC.md`, shared coordinate system (`coords.py`), and structural shell (`01_STRUCTURE`).
- **Phase 1 (Parallel Script Authors):** Separate subagents author room-specific `bpy` modules (`room_kitchen.py`, `room_suite.py`, `room_living.py`) bound strictly to their coordinate bounding boxes.
- **Phase 2 (Coordinator):** Runs `build_all.py` sequentially into Blender, executes `verify_scene.py`, and inspects viewport screenshots.

### 3. Adversarial Design Critique Loop
- After Phase 1 (shell/massing) or Phase 6 (lighting/cameras), spawn a fresh-context `archviz-art-director` or `spatial-compliance-auditor` with only `ARCH_SPEC.md` and the rendered screenshots (no author rationalizations) to catch blind spots early.

## Anti-Patterns
- **Nested persona calls:** Personas never spawn other personas.
- **Concurrent MCP scene mutations:** Never run two live `blender-copilot` write sessions simultaneously on the same Blender instance.
