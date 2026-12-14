# Worked Example: `/deliver` Parallel Fan-Out Report

## Client Delivery Decision: NO-GO

### Delivery Blockers (Must Fix Before Sending)
1. **[structural-integrity-auditor]** `CAB_Kitchen_Base01` <-> `WALL_Kitchen_East` — `verify_scene.py` BVH check found `14` overlapping coplanar face pairs causing Cycles z-fighting along the backsplash. **Fix:** Offset cabinet back panel by `2 mm` (`0.002 m`) or remove coplanar rear face.
2. **[arch-scene-reviewer]** `MAT_Wood_OakWarm` — Roughness and Normal `ImageTexture` nodes are set to `sRGB` instead of `Non-Color`, making the floor look overly glossy. **Fix:** Set `img.colorspace_settings.name = 'Non-Color'` in `src/materials.py`.
3. **[scene-qa-engineer]** `CAM_01_LivingWide` — `rotation_euler.x = 86.4°` (tilted verticals). **Fix:** Lock `rotation_euler.x = math.radians(90.0)` and adjust vertical framing via `cam.data.shift_y = 0.06` in `execute_code`.

### Recommended Polish (Should Fix)
- **[arch-scene-reviewer]** Replace 4 duplicated chair meshes (`CHAIR_Dining.001..003`) with linked instances sharing one mesh data-block.

### Archive & Rollback Plan
- **Frozen snapshot:** `scenes/studio42_v004_pre_delivery.blend` (textures packed via `bpy.ops.file.pack_all()`).
- **Git tag:** `v0.4.0-rc1` for `src/` scripts.
- **Re-render command:** `blender -b scenes/studio42_v004_pre_delivery.blend --python src/render_finals.py`.
