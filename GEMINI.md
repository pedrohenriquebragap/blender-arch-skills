# blender-arch-skills

This is the `blender-arch-skills` project — a production-grade collection of architectural design, parametric `bpy` modeling, and photorealistic ArchViz skills for AI agents using Blender Python and Blender MCP.

> **Scope:** This file configures agents working on the `blender-arch-skills` repository itself. The reusable assets for architectural projects live in `skills/`, `agents/`, `commands/`, and `references/`.

## Project Structure

```
skills/       → 27 core architectural & Blender skills (SKILL.md per directory)
agents/       → 6 specialist personas (arch-scene-reviewer, spatial-compliance-auditor, structural-integrity-auditor, scene-qa-engineer, archviz-art-director, render-performance-auditor)
commands/     → 10 slash commands (/brief, /plan, /build, /verify, /review, /cleanup, /standards, /compliance, /renderperf, /deliver)
references/   → 8 shared architectural & Blender MCP/bpy checklists and standards tables
hooks/        → Optional session lifecycle hooks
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

- Every skill lives in `skills/<kebab-case-name>/SKILL.md`
- YAML frontmatter with `name` and `description` fields
- Description starts with what the skill does (third person), followed by trigger conditions (`Use when...`)
- Every skill includes: Overview, When to Use, Process, Common Rationalizations, Red Flags, Verification
- All dimensions use SI Metric (`m`, `cm`, `mm`) with real-world 1:1 scale (`scale = (1.0, 1.0, 1.0)`)
- Blender 4.x+ / 5.x compatibility (`AgX` view transform, `Principled BSDF` v2 sockets, `blender-copilot` MCP tools + `bpy` / `bmesh`)
