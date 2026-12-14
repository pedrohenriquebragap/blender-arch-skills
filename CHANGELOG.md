# Changelog

All notable changes to `blender-arch-skills` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-14

### Added
- **Single-Router Progressive Disclosure:** Consolidated 26 lifecycle skills into `skills/using-blender-arch-skills/references/<name>/<name>.md` behind the single `using-blender-arch-skills` router, cutting always-on skill-index prompt overhead by ~97% (~2,489 → ~75 tokens/turn).
- **Ready-to-Use Templates (`templates/`):** Added `ARCH_SPEC.md`, `ARCH_STANDARDS.md`, `ARCH_PLAN.md`, `ADR-000-template.md`, `SCENE_CONTEXT.md`, and modular Python `bpy` starter scripts (`templates/bpy/coords.py`, `materials.py`, `verify_scene.py`, `build_all.py`).
- **ArchViz Companion Guides (`references/`):** Added `cad-bim-and-floorplan-import-guide.md` (IFC/DXF/raster 1:1 calibration), `geometry-nodes-archviz-guide.md` (`geonodes_*` MCP tools), and `asset-browser-and-libraries-guide.md`.
- **`/context` Slash Command:** Added `commands/context.toml` for `blender-context-engineering`.
- **Windows PowerShell Hook:** Added `hooks/session-start.ps1` (no `jq` dependency).
- **Branding, Manifest Mirror & Examples:** Added `assets/logo.svg`, `.antigravity-plugin/plugin.json`, `license`/`keywords`/`logo` metadata, `examples/sample-brief-and-plan.md`, and `examples/sample-deliver-report.md`.
- **Automated Validation & CI:** Added `scripts/validate-plugin.mjs`, `scripts/test-plugin.mjs` (`node --test`), and `.github/workflows/validate.yml` (Ubuntu + Windows matrix).

### Fixed
- Replaced non-existent MCP tool `` `pack_all` `` in `commands/deliver.toml` with `bpy.ops.file.pack_all()` via `execute_code`.
- Corrected `blender-copilot-mcp` schema alignment for `scene_set_visibility` (per-object vs collection), `set_camera` (no `shift_y`), `measure_overlap` (AABB-only vs `BVHTree`), `mesh_quality_check` (per `object_name`), `execute_script_headless` vs `execute_script_on_file`, and `set_principled_bsdf` wrapper vs `bpy` v2 sockets + `Non-Color` texture colorspace.
- Added Blender 5.0 compatibility notes (`BLENDER_EEVEE` revert from `BLENDER_EEVEE_NEXT`, `CompositorNodeComposite` / `scene.use_nodes` deprecation).
- Fixed broken `/blender-context-engineering` command reference to `/context` and synced all 26 lifecycle guides in `AGENTS.md`.

## [1.0.0] - 2026-12-13

### Added
- Initial release of `blender-arch-skills` for professional Blender architecture & ArchViz.
