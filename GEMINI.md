# blender-arch-skills

This is the `blender-arch-skills` project — a production-grade collection of architectural design, parametric `bpy` modeling, and photorealistic ArchViz skills for AI agents using Blender Python and Blender MCP.

> **Scope:** This file configures agents working on the `blender-arch-skills` repository itself. The reusable assets for architectural projects live in `skills/`, `agents/`, `commands/`, and `references/`.

## Project Structure

```
skills/       → 1 router skill (using-blender-arch-skills/SKILL.md) + 26 on-demand lifecycle guides in references/
agents/       → 6 specialist personas (arch-scene-reviewer, spatial-compliance-auditor, structural-integrity-auditor, scene-qa-engineer, archviz-art-director, render-performance-auditor)
commands/     → 11 slash commands (/brief, /plan, /build, /verify, /review, /cleanup, /standards, /context, /compliance, /renderperf, /deliver)
references/   → 11 shared architectural & Blender MCP/bpy checklists and technical guides
templates/    → Ready-to-use ARCH_SPEC, ARCH_STANDARDS, ARCH_PLAN, SCENE_CONTEXT, ADR, and bpy starter scripts
examples/     → Worked /brief, /plan, and /deliver output samples
assets/       → Plugin branding (logo.svg)
hooks/        → Optional session lifecycle hooks (.sh + .ps1)
scripts/      → Zero-dependency validator (validate-plugin.mjs) + test suite (test-plugin.mjs)
```

## Skills by Phase

- **Meta:** `using-blender-arch-skills`
- **Define:** `client-brief-interview`, `concept-and-massing-refine`, `arch-spec-driven-design`
- **Plan:** `arch-planning-and-phasing`, `arch-standards-and-constraints`
- **Build:** `incremental-scene-building`, `verification-driven-modeling`, `blender-context-engineering`, `reference-and-code-grounded-design`, `adversarial-design-review`, `interior-and-facade-composition`, `procedural-bpy-architecture`
- **Verify:** `viewport-and-render-inspection`, `scene-debugging-and-recovery`
- **Review:** `scene-review-and-quality`, `scene-and-script-simplification`, `structural-and-geometry-integrity`, `render-and-viewport-optimization`, `spatial-accessibility-and-ergonomics`, `archviz-art-direction-auditing`
- **Deliver:** `blend-versioning-and-git-workflow`, `headless-render-and-ci-automation`, `asset-migration-and-blender-upgrades`, `arch-documentation-and-design-log`, `scene-telemetry-and-render-logging`, `client-delivery-and-archviz-packaging`

## Conventions

- Keep `skills/` restricted to the single top-level router (`skills/using-blender-arch-skills/SKILL.md`) and place all lifecycle guides in `skills/using-blender-arch-skills/references/<kebab-case-name>/<kebab-case-name>.md`
- YAML frontmatter with `name` and `description` fields
- Description starts with what the skill does (third person), followed by trigger conditions (`Use when...` / `Use before...` / `Use after...`)
- Every skill includes: Overview, When to Use, Process, Common Rationalizations, Red Flags, Verification
- Run `node scripts/validate-plugin.mjs` and `node --test scripts/test-plugin.mjs` before committing
- All dimensions use SI Metric (`m`, `cm`, `mm`) with real-world 1:1 scale (`scale = (1.0, 1.0, 1.0)`)
- Blender 4.x / 5.x compatibility (tested on Blender 5.3; `AgX` view transform, `Principled BSDF` v2 sockets, `BLENDER_EEVEE` engine ID, `blender-copilot` MCP tools + `bpy` / `bmesh`)
