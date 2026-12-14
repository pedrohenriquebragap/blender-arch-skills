# ARCH_SPEC — <Project Title>

> **Status:** Draft | Approved | In Production  
> **Blender Version:** Blender 5.3 (4.x/5.x compatible)  
> **Units:** SI Metric (`METRIC`, `scale_length = 1.0`, 1:1 meters)  
> **Render Engine:** Cycles (`AgX`) | EEVEE

---

## 1. Architectural Program & Style Direction

- **Typology & Area:** <e.g., 140 m² single-story residence / 42 m² studio apartment>
- **Style & Mood:** <e.g., Contemporary Brazilian Minimalism — warm oak, off-white plaster, travertine, golden afternoon sunlight>
- **Applicable Codes:** ABNT NBR 9050 / NBR 15575 / Neufert / ISO 21542

---

## 2. Metric Room Schedule

| Room | Clear Width (m) | Clear Length (m) | Ceiling Height (m) | Floor Finish | Notes |
|---|---|---|---|---|---|
| Living / Dining | `4.20` | `6.80` | `2.80` | Warm Oak Plank | North-facing glazing |
| Kitchen | `2.60` | `3.80` | `2.60` | Matte Porcelain | Island clearance `>= 1.10 m` |
| Hallway | `1.20` | `3.50` | `2.60` | Warm Oak Plank | NBR 9050 `>= 0.90 m` |

---

## 3. Structural & Envelope Spec

- **Exterior Walls:** `0.20 m` thickness; **Interior Partitions:** `0.15 m`.
- **Floor Slab:** `0.15 m` structural + `0.05 m` finish; **Ceiling Drop / Shadow Gap:** `20 mm × 20 mm` *tabica*.
- **Doors:** Standard `0.80 × 2.10 m` (accessible `>= 0.80 m` clear opening); **Baseboards:** `0.10 m` high × `0.015 m` thick.

---

## 4. Material Palette (Principled BSDF v2)

| Material Name | Base Color (sRGB) | Roughness | Metallic | Notes |
|---|---|---|---|---|
| `MAT_Plaster_OffWhite` | `#EAE6DF` (`<= 0.85` luma) | `0.78` | `0.0` | Subtle bump (`Non-Color`) |
| `MAT_Wood_OakWarm` | Texture (`sRGB`) | `0.38` | `0.0` | Grain along length; `Non-Color` roughness/normal |
| `MAT_Glass_ArchClear` | `#FFFFFF` | `0.02` | `0.0` | Cycles `Is Shadow Ray -> Transparent BSDF` |

---

## 5. Hero Cameras & Deliverables

- `CAM_01_LivingWide` (`26 mm`, `Z = 1.52 m`, `X = 90°`, `shift_y` tuned for 2-point perspective)
- `CAM_02_KitchenIsland` (`35 mm`, `Z = 1.48 m`, `X = 90°`)
- **Deliverables:** Packed `.blend` snapshot, `2560×1440` AgX PNG/EXR stills, clay proof pass, and glTF/FBX if requested.
