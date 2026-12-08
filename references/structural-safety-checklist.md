# Structural Plausibility, Geometry Integrity & Scene Safety Checklist

Preventing unbuildable geometry, rendering artifacts, and data loss in Blender architectural projects.

## 1. Constructability & Structural Plausibility
- [ ] **Gravity & Support:** Every upper slab, beam, roof, stair flight, island overhang, and wall-mounted cabinet has a continuous, physically plausible load path (no unanchored floating elements).
- [ ] **Solid Assemblies:** Exterior walls (`0.15–0.30 m`), interior walls (`0.10–0.15 m`), slabs (`0.12–0.20 m`), and glazing panes (`0.006–0.024 m`) have real 3D thickness — never single-sided zero-thickness planes.
- [ ] **Watertight Envelope:** Exterior wall-to-slab, wall-to-roof, and window-frame-to-opening joints are sealed with zero light-leak gaps.
- [ ] **Door & Window Rough Openings:** Openings cut cleanly through full wall thickness with frames, casings, and sills properly seated.

## 2. Geometry & Topology Integrity
- [ ] **Manifold Geometry:** Zero non-manifold edges, zero-area degenerate faces, or loose vertices on structural and hero meshes (`mesh_quality_check`).
- [ ] **Outward Normals:** All closed solids have consistent outward normals (`bmesh.ops.recalc_face_normals`); zero negative object scales (`scale.x < 0`).
- [ ] **Zero Z-Fighting:** No coplanar overlapping faces (e.g., floor finish overlapping structural slab at identical `Z`, baseboard overlapping wall face). Offset finish layers cleanly or trim host geometry.
- [ ] **Clean Booleans:** All boolean cuts use `EXACT` solver (or clean `bmesh` cuts) with overlapping/coplanar cutter faces offset past the host wall by `>= 0.02 m` to prevent boolean artifacts.

## 3. Scene & `bpy` Script Safety
- [ ] **Incremental Backups:** Save a versioned `.blend` snapshot (`project_v001.blend`) before destructive batch operations (`modifier_apply_all`, `scene_cleanup`, bulk booleans).
- [ ] **Scoped Destructive Ops:** `bpy` scripts clear only their owned collection(s), never silently wiping user collections or cameras via `read_factory_settings` without explicit consent.
- [ ] **Asset Path Safety:** Use relative paths (`//textures/...`) and verify zero missing images (`bpy.data.images`) prior to delivery or export.
- [ ] **No Untrusted Code Execution:** Never execute downloaded third-party `.blend` auto-run Python scripts blindly.
