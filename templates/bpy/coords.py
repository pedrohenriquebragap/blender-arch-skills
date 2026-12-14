"""Parametric SI Metric (1:1 meters) coordinate constants derived from ARCH_SPEC.md."""

from dataclasses import dataclass


@dataclass(frozen=True)
class RoomBounds:
    x_min: float
    x_max: float
    y_min: float
    y_max: float
    z_floor: float = 0.0
    ceiling_height: float = 2.80

    @property
    def width(self) -> float:
        return self.x_max - self.x_min

    @property
    def length(self) -> float:
        return self.y_max - self.y_min


# Wall & slab thicknesses (meters)
WALL_EXT = 0.20
WALL_INT = 0.15
SLAB_THICK = 0.20
BASEBOARD_H = 0.10
BASEBOARD_T = 0.015
BEVEL_ARCH = 0.003  # 3 mm architectural micro-bevel

# Canonical Outliner collections
COLLECTIONS = (
    "00_ENV",
    "01_STRUCTURE",
    "02_ENVELOPE",
    "03_MILLWORK",
    "04_FURNITURE",
    "05_LIGHTING",
    "06_CAMERAS",
)

# Example room bounds (replace with project ARCH_SPEC.md values)
LIVING = RoomBounds(x_min=0.0, x_max=4.20, y_min=0.0, y_max=6.80, ceiling_height=2.80)
KITCHEN = RoomBounds(x_min=4.35, x_max=6.95, y_min=0.0, y_max=3.80, ceiling_height=2.60)
