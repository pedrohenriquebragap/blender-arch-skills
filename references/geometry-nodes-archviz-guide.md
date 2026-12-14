# Geometry Nodes for ArchViz Guide

Use Geometry Nodes (and the `blender-copilot-mcp` `geonodes_*` tools) for parametric, non-destructive architectural repetition instead of baking heavy static meshes.

---

## 1. Ideal ArchViz Use Cases
- **Facades & Louvers (*Brise-Soleil*):** Parametric slat count, spacing, angle, and height driven by group inputs.
- **Flooring, Decking & Cladding:** Instanced plank/tile grids with slight per-island random rotation/Z-offset (`1–2 mm`) and UV/color variation.
- **Vegetation & Pebbles:** Instanced grass tufts, gravel, or courtyard plants using `geonodes_preset_scatter` (Poisson-disk density + camera-frustum culling for VRAM savings).
- **Railings, Balusters & Suspended Lights:** Curve-to-points instancing along architectural splines.

## 2. Using `blender-copilot-mcp` Geometry Nodes Tools
Available MCP tools: `geonodes_create`, `geonodes_add_node`, `geonodes_connect`, `geonodes_set_input`, `geonodes_list_nodes`, `geonodes_preset_scatter`.
- Always keep outputs as **Instances** (`Instance on Points`) rather than calling `Realize Instances` unless a downstream boolean/export requires realized geometry — Cycles renders instances with near-zero extra VRAM.
- Expose clean architectural parameters (`Spacing (m)`, `Width (m)`, `Seed`) on the modifier so adjustments never require rewriting the node tree.

## 3. Export & QA Caveats
- Before exporting to glTF/FBX/USD, verify whether the target format needs `Realize Instances` or applied modifiers on a **delivery copy** (never destroy the non-destructive source `.blend`).
- Ensure scattered assets have applied `(1, 1, 1)` scale and bottom-center origins (`Z = 0`) so instances sit flush on floors/terrain.
