# blender-arch-skills

Production-grade architectural design, parametric `bpy` modeling, and photorealistic ArchViz skills, specialist personas, and slash commands for AI agents working with **Blender Python (`bpy`)** and **Blender MCP** (`blender-copilot`).

Inspired by the architecture of [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills), re-engineered from the ground up for **professional architectural workflows** — enforcing real-world metric scale (1:1), ergonomic & building-code compliance (Neufert, ABNT NBR 9050 / NBR 15575, ADA/ISO 21542), clean manifold topology, physically accurate PBR materials, architectural lighting, and visual proof at every step.

---

## Architecture (Antigravity-Native)

| Layer | Location | Role |
|---|---|---|
| **Always-On Rule** | `rules/AGENTS.md` | Enforces SI metric 1:1 scale, canonical Outliner, `AgX`, and visual/geometric proof whenever the plugin is enabled |
| **Router Skill & Guides** | `skills/using-blender-arch-skills/` | 1 router (`SKILL.md`) + 26 on-demand lifecycle guides in `references/<name>/<name>.md` — cuts per-turn skill-index overhead by ~97% (~2,489 → ~75 tokens/turn) |
| **Personas** | `agents/<role>.md` | 6 specialist architectural review & audit subagents with structured report formats |
| **Slash Commands** | `commands/<cmd>.toml` | 11 workflow orchestrators (`/brief`, `/plan`, `/build`, `/verify`, `/review`, `/cleanup`, `/standards`, `/context`, `/compliance`, `/renderperf`, `/deliver`) |
| **Shared References** | `references/*.md` | 11 reusable checklists & ArchViz guides (`bpy`/MCP patterns, Blender 5.0 guardrails, CAD/BIM/IFC, Geometry Nodes, Asset Browser, NBR 9050/Neufert) |
| **Templates & Examples** | `templates/`, `examples/` | Ready-to-use `ARCH_SPEC.md`, `ARCH_STANDARDS.md`, `ARCH_PLAN.md`, `SCENE_CONTEXT.md`, ADR, starter `bpy` scripts, and worked `/brief`/`/deliver` samples |
| **Optional Hooks & Validation** | `hooks/session-start.{sh,ps1}`, `scripts/` | Bash + PowerShell fallback hooks (omitting `hooks.json` so Antigravity uses `rules/AGENTS.md` without double-injection) + zero-dependency validator & `node --test` suite |

---

## Full Architectural Lifecycle

```
DEFINE  →  PLAN  →  BUILD  →  VERIFY  →  REVIEW  →  DELIVER
```

### 1. Define (Briefing & Program)
- `client-brief-interview` — Structured architectural briefing interview (program, site, style, lighting mood, deliverables).
- `concept-and-massing-refine` — Massing studies, spatial zoning, circulation diagrams, and material direction.
- `arch-spec-driven-design` — Authoritative `ARCH_SPEC.md` with room schedule, exact metric dimensions, structural grid, material palette, and camera list.

### 2. Plan & Standards
- `arch-planning-and-phasing` — Dependency-ordered architectural phasing (units/grid → shell/structure → openings → millwork → furniture → PBR → lighting/cameras → render).
- `arch-standards-and-constraints` — Written quality contract `ARCH_STANDARDS.md` (scale, tolerances, NBR 9050/Neufert clearances, polycount/VRAM budgets).

### 3. Build (Parametric `bpy` + Blender MCP)
- `incremental-scene-building` — Thin, verifiable spatial slices with `.blend` savepoints and viewport proof.
- `verification-driven-modeling` — Automated `bpy` dimensional, clearance, and overlap assertions before/alongside geometry generation.
- `blender-context-engineering` — Coordinate systems, Outliner hierarchy, naming conventions, and multi-session scene state.
- `reference-and-code-grounded-design` — Real-world dimensions (Neufert, ABNT NBR, manufacturer specs) and verified Blender 4.x/5.x `bpy` APIs.
- `adversarial-design-review` — Fresh-context critique of proportions, constructability, and spatial logic before detailing.
- `interior-and-facade-composition` — Production architectural detailing: shadow gaps, baseboards, window mullions, bevels, millwork tolerances, and realistic staging.
- `procedural-bpy-architecture` — Modular, reusable, deterministic `bpy`/`bmesh` architectural builders.

### 4. Verify (Visual & Geometric QA)
- `viewport-and-render-inspection` — Visual QA loop via Blender MCP (`viewport_set_view`, `get_viewport_screenshot`, `render_still`, clay/wireframe passes).
- `scene-debugging-and-recovery` — Root-cause debugging for booleans, z-fighting, black renders, UV stretching, fireflies, and `bpy` context errors.

### 5. Review & Optimize
- `scene-review-and-quality` — Five-axis technical and visual scene/script review.
- `scene-and-script-simplification` — Outliner cleanup, linked instancing, material deduplication, and `bpy` refactoring.
- `structural-and-geometry-integrity` — Manifold topology, normal orientation, structural plausibility, non-destructive modifiers, and backup safety.
- `render-and-viewport-optimization` — Cycles/EEVEE tuning, adaptive sampling, OpenImageDenoise, light paths, VRAM caps, and AgX color management.
- `spatial-accessibility-and-ergonomics` — ABNT NBR 9050, NBR 15575, Neufert, and ADA/ISO 21542 spatial compliance audits.
- `archviz-art-direction-auditing` — Camera framing (2-point perspective, focal lengths), lighting hierarchy, PBR realism, and P0–P3 critique.

### 6. Deliver (Versioning, Automation, Docs & Packaging)
- `blend-versioning-and-git-workflow` — Git for `bpy` scripts + incremental `.blend` snapshots (`v001`, `v002`).
- `headless-render-and-ci-automation` — Headless Blender (`blender -b --python` / `execute_script_headless`) batch rendering and QA gates.
- `asset-migration-and-blender-upgrades` — Blender 3.x → 4.x/5.x `bpy` migration (Principled BSDF v2, EEVEE Next, AgX) and proxy-to-hero replacement.
- `arch-documentation-and-design-log` — Architectural Design Records (ADRs), room/material schedules, and lighting sheets.
- `scene-telemetry-and-render-logging` — Polycount, VRAM, render time, and scene health reporting.
- `client-delivery-and-archviz-packaging` — Packed textures, EXR/PNG stills, clay/wireframe proofs, glTF/FBX/USD exports, and rollback archives.

---

## Specialist Personas (`agents/`)

| Persona | Focus |
|---|---|
| `arch-scene-reviewer` | 5-axis review: Dimensional Accuracy, Topology, Scene Organization, Realism, Performance |
| `spatial-compliance-auditor` | Ergonomics & accessibility (ABNT NBR 9050, NBR 15575, Neufert, ADA/ISO 21542) |
| `structural-integrity-auditor` | Constructability, gravity/cantilever sanity, manifold/z-fighting checks, backup safety |
| `scene-qa-engineer` | Automated `bpy` geometric assertions, overlap/clearance checks, multi-angle visual proof |
| `archviz-art-director` | Camera composition, 2-point perspective, lighting mood, PBR storytelling, P0–P3 triage |
| `render-performance-auditor` | Cycles/EEVEE speed, VRAM budgets, instancing, sampling, denoising, AgX pipeline |

---

## Slash Commands (`commands/`)

- `/brief` — Create or update `ARCH_SPEC.md`
- `/plan` — Break the architectural project into dependency-ordered phases
- `/build` — Build phase-by-phase with `bpy` + Blender MCP and visual proof
- `/verify` — Run automated geometric, dimensional, and visual QA checks
- `/review` — Run a five-axis architectural scene & script review
- `/cleanup` — Simplify Outliner hierarchy, materials, and `bpy` scripts
- `/standards` — Establish and enforce `ARCH_STANDARDS.md`
- `/context` — Initialize, update, or resume `GEMINI.md` + `SCENE_CONTEXT.md`
- `/compliance` — Run ABNT NBR 9050 / Neufert spatial ergonomics & accessibility audit
- `/renderperf` — Run Cycles/EEVEE render & viewport performance audit
- `/deliver` — Pre-delivery fan-out (`arch-scene-reviewer` + `structural-integrity-auditor` + `scene-qa-engineer`) → GO/NO-GO decision

---

## Quick Start

1. Connect a Blender MCP server (such as `blender-copilot`) and ensure Blender 4.x / 5.x (tested on **Blender 5.3**) is installed.
2. Install this repository under `~/.gemini/config/plugins/blender-arch-skills` (macOS/Linux) or `%USERPROFILE%\.gemini\config\plugins\blender-arch-skills` (Windows PowerShell):
   ```powershell
   git clone https://github.com/pedrohenriquebragap/blender-arch-skills.git "$env:USERPROFILE\.gemini\config\plugins\blender-arch-skills"
   ```
3. Start a new architectural project with `/brief` → `/standards` → `/plan` → `/build` (and `/context` for `SCENE_CONTEXT.md` handoffs).
4. Before presenting final renders to a client, run `/deliver`.
5. Validate and test the plugin repository locally at any time with:
   ```bash
   node scripts/validate-plugin.mjs
   node --test scripts/test-plugin.mjs
   ```

## License

MIT — see [LICENSE](LICENSE).
