# blender-arch-skills

Production-grade architectural design, parametric `bpy` modeling, and photorealistic ArchViz skills, specialist personas, and slash commands for AI agents working with **Blender Python (`bpy`)** and **Blender MCP** (`blender-copilot`).

Inspired by the architecture of [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills), re-engineered from the ground up for **professional architectural workflows** — enforcing real-world metric scale (1:1), ergonomic & building-code compliance (Neufert, ABNT NBR 9050 / NBR 15575, ADA/ISO 21542), clean manifold topology, physically accurate PBR materials, architectural lighting, and visual proof at every step.

---

## Architecture: 3 Composable Layers

| Layer | Location | Role |
|---|---|---|
| **Skills** | `skills/<name>/SKILL.md` | Actionable architectural & `bpy`/MCP workflows with process steps, anti-rationalization guards, red flags, and verification criteria (27 skills). |
| **Personas** | `agents/<role>.md` | Specialist architectural review & audit subagents with clear perspectives and structured report formats (6 personas). |
| **Slash Commands** | `commands/<cmd>.toml` | User-facing workflow entry points and multi-persona orchestrators (10 commands). |
| **Shared References** | `references/*.md` | Reusable technical tables, Blender MCP + `bpy` idioms, ergonomics/code tables, and checklists (8 references). |
| **Hooks** | `hooks/*.sh` | Optional session-start meta-skill injection and scene-protection hooks. |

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
- `/compliance` — Run ABNT NBR 9050 / Neufert spatial ergonomics & accessibility audit
- `/renderperf` — Run Cycles/EEVEE render & viewport performance audit
- `/deliver` — Pre-delivery fan-out (`arch-scene-reviewer` + `structural-integrity-auditor` + `scene-qa-engineer`) → GO/NO-GO decision

---

## Quick Start

1. Connect a Blender MCP server (such as `blender-copilot`) and ensure Blender 4.x+ is installed.
2. Install this repository as an agent plugin (e.g., under `~/.gemini/config/plugins/blender-arch-skills` or your agent's plugins directory).
3. Start a new architectural project with `/brief` → `/standards` → `/plan` → `/build`.
4. Before presenting final renders to a client, run `/deliver`.

## License

MIT — see [LICENSE](LICENSE).
