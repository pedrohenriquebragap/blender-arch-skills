---
name: blend-versioning-and-git-workflow
description: Structures Git version control for Blender Python (bpy) architectural scripts alongside incremental .blend milestone snapshots, semantic commits per architectural phase, and clean Git LFS / .gitignore hygiene. Use when committing scripts, saving milestones, branching design options, or tagging client deliveries.
---

# `.blend` Versioning & Git Workflow

## Overview

Architectural projects evolve through client revisions (*"try oak instead of concrete"*, *"widen the kitchen island by 30 cm"*). Without disciplined versioning, `.blend` files become `house_final_v2_REAL_FINAL.blend` and `bpy` scripts drift out of sync. This skill pairs clean Git history for Python scripts & specs with incremental `.blend` snapshots.

## When to Use

- Initializing version control for a new Blender architectural project.
- Saving milestones after each architectural phase (`Phase 1 shell`, `Phase 3 millwork`, `Phase 6 lighting`).
- Exploring an alternative architectural design option on a dedicated branch.
- Tagging a client presentation or final delivery.

## Process

1. **Separate Text Source from Binary Artifacts:**
   - **Track in Git:** `ARCH_SPEC.md`, `ARCH_STANDARDS.md`, `ARCH_PLAN.md`, `src/*.py`, `verify_scene.py`, `scene_report.json`, lightweight reference notes.
   - **Ignore in `.gitignore`:** `*.blend1`, `*.blend2`, `*.tmp`, `renders/*.exr`, large caches, `__pycache__/`.
   - **Binary `.blend` & Textures:** Store milestone `.blend` files with monotonic naming (`scenes/<project>_v001_shell.blend`, `scenes/<project>_v002_millwork.blend`, `scenes/<project>_v003_final.blend`) — use Git LFS if committing binaries to a remote, or keep binaries out of Git and rely on deterministic `build_all.py` rebuilds.
2. **Atomic Commits per Architectural Phase:**
   - Use Conventional Commits adapted to architecture:
     - `feat(shell): build structural walls, slabs, and roof per ARCH_SPEC`
     - `feat(millwork): add kitchen island cabinetry with 2mm reveals`
     - `fix(ergonomics): widen hallway to 1.10m per NBR 9050`
     - `perf(cycles): convert dining chairs and downlights to linked instances`
     - `docs(spec): add delta spec for mezzanine office`
3. **Branch Design Alternatives Cleanly:**
   - Never overwrite an approved scheme when exploring a client option; branch (`git checkout -b option/dark-walnut-kitchen`) and merge only after client sign-off.
4. **Tag Milestones & Client Deliveries:**
   - Tag frozen deliveries (`git tag -a v1.0.0-client-delivery -m "Final ArchViz delivery"`).

## Common Rationalizations

- *"I'll commit everything at the end of the project."* → One giant commit makes it impossible to revert a bad lighting change or broken boolean refactor cleanly.

## Red Flags

- Committing `*.blend1` auto-backups or multi-gigabyte uncompressed `.exr` renders into standard Git history.
- Overwriting the only `.blend` file before running destructive batch modifiers or booleans.

## Verification

- `git status` is clean with `.gitignore` excluding temporary `.blend1`/render bloat.
- Every architectural phase has a clear atomic commit and matching `.blend` milestone snapshot.
