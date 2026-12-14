# Blender Architectural Engineering Rules

When working on architectural, interior design, facade, or ArchViz projects in Blender (via Python `bpy` or Blender MCP):

1. **Skill-First Lifecycle:** Follow `DEFINE -> PLAN -> BUILD -> VERIFY -> REVIEW -> DELIVER`. Load `using-blender-arch-skills` and read the matching `references/<name>/<name>.md` lifecycle guide before mutating a Blender scene.
2. **Strict Metric 1:1 Scale:** Always enforce `METRIC` (`scale_length = 1.0`), real-world dimensions grounded in `ARCH_SPEC.md`, Neufert, and ABNT NBR 9050 / NBR 15575 (or local code), and applied transforms (`scale == (1.0, 1.0, 1.0)`).
3. **Canonical Outliner & Naming:** Organize all objects into `00_ENV`, `01_STRUCTURE`, `02_ENVELOPE`, `03_MILLWORK`, `04_FURNITURE`, `05_LIGHTING`, `06_CAMERAS` with semantic names (zero `Cube.001` or `Material.001`).
4. **Architectural Realism Over CG Boxes:** Model real wall/slab thicknesses, micro-bevels (`1–5 mm`), baseboards/shadow gaps, window mullions/sills, and `2–3 mm` millwork reveals. Use `AgX` color management, physically plausible `Principled BSDF` v2 values, and 2-point perspective cameras (`X = 90°`, vertical framing via `shift_y`).
5. **Visual & Geometric Proof Mandatory:** Never declare a phase done just because Python ran without exceptions. Verify with geometric assertions (`measure_dimensions`, `measure_overlap`, `mesh_quality_check`) and fresh visual captures (`get_viewport_screenshot` / `render_still`).
