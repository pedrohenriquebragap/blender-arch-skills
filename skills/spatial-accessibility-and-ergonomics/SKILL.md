---
name: spatial-accessibility-and-ergonomics
description: Audits and remediates Blender architectural layouts for human-scale ergonomics, universal accessibility, and building-code compliance using ABNT NBR 9050, NBR 15575, Neufert Architects' Data, and ADA/ISO 21542. Use when validating floor plans, stairs, doors, clearances, or room layouts before delivery.
---

# Spatial Accessibility & Ergonomics

## Overview

Beautiful materials cannot rescue an unusable room. If a dining chair cannot pull back from a wall, a stair violates Blondel's formula, or a bathroom door hits the toilet, the architecture fails professionally. This skill audits and fixes spatial ergonomics and accessibility directly in 3D using exact metric measurements.

## When to Use

- After modeling the structural shell and openings (Phase 1–2) to verify doors, corridors, stairs, and window ratios.
- After placing millwork and furniture (Phase 3–4) to verify real human circulation and clearances.
- When running `/compliance` or preparing an architectural project for client or technical review.

## Process

1. **Load Applicable Standards:** Consult `references/spatial-compliance-checklist.md` (ABNT NBR 9050, NBR 15575, Neufert, ISO 21542 / ADA) and `ARCH_STANDARDS.md`.
2. **Measure Actual 3D Clearances** via `measure_distance`, `measure_dimensions`, `measure_overlap`, and `bpy` bounding-box scripts:
   - **Circulation:** Hallways `>= 0.90 m` (accessible `>= 1.20 m`); unobstructed `1.50 m` wheelchair turning circles in accessible wet/circulation zones.
   - **Doors:** Clear opening `>= 0.80 × 2.10 m` (habitable/accessible), zero door-swing collisions with furniture, toilets, or adjacent doors.
   - **Stairs & Guardrails:** Verify `0.63 <= 2*riser + tread <= 0.64 m` (Blondel), uniform risers `0.16–0.18 m`, treads `0.28–0.32 m`, headroom `>= 2.10 m`, guardrail height `>= 1.05–1.10 m`, baluster gap `<= 0.11 m`.
   - **Room Ergonomics:** Kitchen aisle `>= 1.10–1.20 m` & counter `0.85–0.92 m`; dining chair back clearance `>= 0.90 m`; bed side/foot clearance `>= 0.60–0.70 m`; toilet centerline `>= 0.40–0.45 m` from side wall & `>= 0.60 m` front clearance.
   - **Daylight & Safety (NBR 15575):** Habitable room window glazing `>= 1/6–1/8` of floor area; upper-floor sills `>= 1.05–1.10 m` or guarded.
3. **Remediate Violations at the Root:** Adjust wall/opening/millwork coordinates in `src/coords.py` and the parametric `bpy` builders — never fudge measurements.
4. **Re-Verify Quantitatively & Visually:** Re-run clearance assertions and capture a top-down plan cutaway screenshot (`get_viewport_screenshot`).

## Common Rationalizations

- *"It's just an ArchViz render, nobody will actually walk through it."* → Real architects and clients spot cramped corridors, tiny doors, and awkward stairs instantly — ergonomics is core to architectural credibility.

## Red Flags

- Estimating clearances visually from perspective cameras instead of measuring exact 3D metric distances.
- Stairs with arbitrary riser heights (e.g., `22 cm`) or inconsistent first/last steps.
- Dining tables or beds shoved against walls with `< 0.50 m` passage.

## Verification

- Measured clearances table generated from actual Blender 3D coordinates against `references/spatial-compliance-checklist.md`.
- Zero Critical code/usability violations remain; top-down plan cutaway visually confirms clear circulation.
