#!/usr/bin/env python3
"""Check the Unity camera framing numerically: project pitch, goals, stands and the
starting 22 players through the same view/projection maths the game uses, and report
where each lands on a 16:9 frame. Catches cameras that sit inside the stands or cut
the pitch out of shot without needing a graphics device."""
import math

W, H = 1600.0, 900.0
FOV = 46.0
ASPECT = W / H


def sub(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
def cross(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def dot(a, b): return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]
def norm(a):
    m = math.sqrt(dot(a, a)) or 1.0
    return (a[0]/m, a[1]/m, a[2]/m)


def project(pos, target, p):
    f = norm(sub(target, pos))
    up = (0.0, 1.0, 0.0)
    r = norm(cross(up, f))
    u = cross(f, r)
    v = sub(p, pos)
    x, y, z = dot(v, r), dot(v, u), dot(v, f)
    if z <= 0.05:
        return None
    t = math.tan(math.radians(FOV * 0.5))
    nx = x / (z * t * ASPECT)
    ny = y / (z * t)
    return ((nx * 0.5 + 0.5) * W, (1 - (ny * 0.5 + 0.5)) * H, z)


def inside(pt):
    return pt is not None and 0 <= pt[0] <= W and 0 <= pt[1] <= H


def report(name, pos, target, points):
    print("=== %s  cam=%s target=%s" % (name, pos, target))
    for label, p in points:
        pt = project(pos, target, p)
        if pt is None:
            print("   %-22s BEHIND CAMERA" % label)
            continue
        print("   %-22s px=(%7.1f,%7.1f) depth=%6.1f %s" % (
            label, pt[0], pt[1], pt[2], "in frame" if inside(pt) else "OUT"))


pitch = []
for sx in (-1, 1):
    for sz in (-1, 1):
        pitch.append(("pitch corner %+d%+d" % (sx, sz), (sx * 52.5, 0.0, sz * 34.0)))
pitch += [
    ("centre spot", (0.0, 0.0, 0.0)),
    ("near touchline centre", (0.0, 0.0, -34.0)),
    ("far touchline centre", (0.0, 0.0, 34.0)),
    ("goal +X post top", (52.5, 2.44, 0.0)),
    ("goal -X post top", (-52.5, 2.44, 0.0)),
    ("near stand top", (0.0, 10.5, -42.5)),
    ("far stand top", (0.0, 10.5, 42.5)),
    ("near roof", (0.0, 13.5, -50.0)),
    ("far roof", (0.0, 13.5, 50.0)),
]

# starting 4-3-3 for team 0 (attacking +X), from MatchSim formation arrays
fx = [-0.92, -0.62, -0.60, -0.58, -0.30, -0.28, -0.26, 0.10, 0.14, 0.42, 0.48]
fz = [0.0, -0.62, 0.0, 0.62, -0.52, 0.0, 0.52, -0.55, 0.55, -0.22, 0.22]
for i in range(11):
    pitch.append(("P%d" % i, (fx[i] * 52.5 * 0.92, 1.0, fz[i] * 34.0 * 0.82)))

report("match camera, ball at centre", (0.0, 17.0, -40.0), (0.0, 2.2, 0.0), pitch)

home = [p for p in pitch if p[0].startswith(("pitch corner", "near touchline", "far touchline", "centre"))]
home += [("near stand top", (0.0, 10.5, -42.5)), ("far stand top", (0.0, 10.5, 42.5))]
report("home camera pan centre", (0.0, 17.0, -31.0), (0.0, 3.0, 6.0), home)
