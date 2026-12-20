"""Reproject three E12 corners in the user's aerial reference. No footage required."""
import csv
import json
import math
import statistics
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def project(xyz, pose, data):
    center = pose["camera_center_m"]
    delta = [x - origin for x, origin in zip(xyz, center)]
    x, y, depth = (sum(a * b for a, b in zip(row, delta))
                   for row in pose["world_to_cv_R"])
    if depth <= 0:
        raise ValueError("Control behind camera")
    x, y = x / depth, y / depth
    r2 = x*x + y*y
    k1, k2 = data["radial"]
    scale = pose["focal_px"] * (1 + k1*r2 + k2*r2*r2)
    cx, cy = data["principal_point_px"]
    return cx + x*scale, cy + y*scale


def check(output=None):
    data = json.loads((HERE / "roof-anchors.json").read_text())
    rows = []
    for pose in data["poses"]:
        for i, name in enumerate(data["corner_names"]):
            ref = pose["annotated_xy_px"][i]
            old = project(data["prior_roof_xyz_m"][i], pose, data)
            new = project(data["revised_roof_xyz_m"][i], pose, data)
            rows.append([pose["frame"], pose["time_s"], name, *ref,
                         *old, *new, math.dist(ref, old), math.dist(ref, new)])
    if output:
        with Path(output).open("w", newline="") as out:
            writer = csv.writer(out)
            writer.writerow(["frame", "video_time_s", "corner", "annotated_x", "annotated_y",
                             "prior_x", "prior_y", "revised_x", "revised_y",
                             "prior_distance_px", "revised_distance_px"])
            writer.writerows(rows)
    for label, col in (("prior", -2), ("revised", -1)):
        values = [row[col] for row in rows]
        print(f"{label} | {len(values)} points | median {statistics.median(values):.2f} px"
              f" | maximum {max(values):.2f} px at 960 x 540")
    return rows


if __name__ == "__main__":
    check(sys.argv[1] if len(sys.argv) > 1 else None)
