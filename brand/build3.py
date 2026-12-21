"""Kizito Woodworks emblem, round 3: hammer, screwdriver and drill as precise geometric solids.

Professional construction rules:
- Flat colour only. Depth comes from two flat planes per tool (light upper face, shadow lower face),
  like a bevelled metal badge, with no gradients, glows or cartoon outlines.
- Overlaps are separated by a knockout gap in the ground colour, so the mark reads at 16 px and cuts
  cleanly in one colour (vinyl, laser engraving, embroidery).
- One stroke-free silhouette per tool, built on a 240-unit grid with consistent radii.
"""
import os, sys
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "build.py")).read()
exec(SRC.split("os.makedirs(OUT")[0])

GAP = 5  # knockout gap width (units)

# ---------- tool silhouettes, drawn along +x, centred on y=0 ----------
def hammer_shapes():
    """Handle from x=-96 to 64; head perpendicular at x 60..86. Face toward -y, claw toward +y."""
    handle = "M-96 -6.5H62V6.5H-96A6.5 6.5 0 0 1 -96 -6.5Z"
    # head: face block, neck, and a claw that sweeps back toward the handle
    head = ("M60 -42H86V-36H84V-8H86V8"
            "C86 22 82 34 72 46"     # outer curve of claw
            "L66 41"                 # claw tip
            "C73 31 74 20 74 8"      # inner curve
            "V-8H62V-36H60Z")
    return [handle, head]

def screwdriver_shapes():
    """Handle x -96..-30 (fluted), ferrule -30..-24, shaft -24..72, flat tip 72..88."""
    handle = "M-86 -11H-30V11H-86A10 10 0 0 1 -96 1V-1A10 10 0 0 1 -86 -11Z"
    ferrule = "M-31 -8H-22V8H-31Z"
    shaft = "M-23 -3.5H72L88 -1.6V1.6L72 3.5H-23Z"
    return [handle, ferrule, shaft]

def screwdriver_flutes():
    return "M-88 -3.5H-38M-88 3.5H-38"

def drill_shapes():
    """Pistol drill facing left, absolute coords around (0,0) = centre of the emblem."""
    body = "M-40 -30H40A16 16 0 0 1 40 2H-40Z"                 # motor housing, rounded back
    collar = "M-56 -24H-40V-4H-56Z"                            # clutch collar
    chuck = "M-72 -21L-56 -24V-4L-72 -7Z"                      # tapered chuck
    bit = "M-104 -15.5H-72V-10.5H-104L-110 -13Z"               # drill bit with point
    grip = "M6 2H32L38 52H14Z"                                 # handle, slight rake
    trig = "M-4 6H6V22H-4A5 5 0 0 1 -4 6Z"                     # trigger
    batt = "M0 52H52V70H0Z"                                    # battery
    return [body, collar, chuck, bit, grip, trig, batt]

def drill_details(col):
    vents = "".join(f'<path d="M{x} -22V-8" stroke="{col}" stroke-width="3" stroke-linecap="round"/>' for x in (22, 30, 38))
    seam = f'<path d="M-40 -14H8" stroke="{col}" stroke-width="1.6"/><path d="M4 61H48" stroke="{col}" stroke-width="1.6"/>'
    return vents + seam

# ---------- assembly ----------
def tool_group(shapes, light, shadow, transform, uid, extra="", split=0):
    """Two-plane fill: light everywhere, shadow on the lower half (local y > 0)."""
    d = "".join(shapes)
    return (f'<g transform="{transform}">'
            f'<clipPath id="{uid}"><rect x="-200" y="{split}" width="400" height="200"/></clipPath>'
            f'<path d="{d}" fill="{light}"/>'
            f'<path d="{d}" fill="{shadow}" clip-path="url(#{uid})"/>{extra}</g>')

def knockout(shapes, transform, ground, w=GAP):
    d = "".join(shapes)
    return f'<g transform="{transform}"><path d="{d}" fill="{ground}" stroke="{ground}" stroke-width="{2*w}" stroke-linejoin="round"/></g>'

def emblem_core(uid, ground, light, shadow, detail, flat=False):
    """Hammer (head top-left) crossed with screwdriver (tip top-right); drill in front."""
    th = "rotate(-135)"
    ts = "rotate(-45)"
    td = "translate(4 6) scale(.68)"
    if flat:
        light = shadow = light
    hs, ss, ds = hammer_shapes(), screwdriver_shapes(), drill_shapes()
    sd = tool_group(ss, light, shadow, ts, uid + "s",
                    f'<path d="{screwdriver_flutes()}" stroke="{ground}" stroke-width="2.2" stroke-linecap="round"/>')
    hm = tool_group(hs, light, shadow, th, uid + "h")
    dr = tool_group(ds, light, shadow, td, uid + "d", drill_details(ground), split=-14)
    return (sd + knockout(hs, th, ground) + hm + knockout(ds, td, ground) + dr)

def ring(r, col, n=72, w=1.4):
    import math
    t = []
    for i in range(n):
        a = math.radians(i * 360 / n - 90)
        L = 8 if i % 6 == 0 else 3.5
        t.append(f'M{r*math.cos(a):.2f} {r*math.sin(a):.2f}L{(r-L)*math.cos(a):.2f} {(r-L)*math.sin(a):.2f}')
    return f'<circle r="{r}" fill="none" stroke="{col}" stroke-width="{w}"/><path d="{"".join(t)}" stroke="{col}" stroke-width="1.1"/>'

PAL = {
    # ground, light plane, shadow plane, ring colour
    "gold_on_blue": (BLUE, "#D2B57E", "#A8854D", GOLD),
    "blue_on_paper": (PAPER, "#2F4F82", BLUE, BLUE),
    "paper_on_blue": (BLUE, "#F7F3EC", "#D9D2C4", GOLD),
}

def emblem(uid, pal="gold_on_blue", with_ring=True, flat=False, disc=True):
    g, l, s, rc = PAL[pal]
    S = 240
    core = emblem_core(uid, g, l, s, None, flat=flat)
    disc_el = f'<circle r="118" fill="{g}"/>' if disc else ""
    rg = ring(106, rc) if with_ring else ""
    return svg(S, S, f'<g transform="translate(120 120)">{disc_el}{rg}<g transform="scale(.9)">{core}</g></g>',
               "Kizito Woodworks emblem: crossed hammer and screwdriver with a power drill")

def wordmark(fg, accent, sub):
    d, w, b = text("Kizito", "zr", 120, 0, 0)
    x0, x1 = b[0], b[2]
    yd = 46
    dw, _, db = text("WOODWORKS", "gm", 19, (x0 + x1) / 2, yd + 7, track=0.34, anchor="middle")
    g = 13
    body = (f'<path d="{d}" fill="{fg}"/><path d="{dw}" fill="{sub}"/>'
            f'<path d="M{x0:.1f} {yd}H{db[0]-g:.1f}M{db[2]+g:.1f} {yd}H{x1:.1f}" stroke="{accent}" stroke-width="1.8"/>'
            f'<path d="M{x0:.1f} {yd-12}V{yd+12}M{x1:.1f} {yd-12}V{yd+12}" stroke="{accent}" stroke-width="1.2"/>'
            + tick(x0, yd, 7, accent, 2.2) + tick(x1, yd, 7, accent, 2.2))
    return body, x0, x1, b[1]

def lockup(uid, dark=False):
    pal = "gold_on_blue"
    g, l, s, rc = PAL[pal]
    fg, sub = (PAPER, GOLDL) if dark else (BLUE, BLUE)
    word, x0, x1, top = wordmark(fg, GOLD, sub)
    core = emblem_core(uid, g, l, s, None)
    em = f'<g transform="translate(95 95)"><circle r="92" fill="{g}"/>{ring(83, rc)}<g transform="scale(.7)">{core}</g></g>'
    W = 190 + 34 + (x1 - x0) + 20
    return svg(W, 190, em + f'<g transform="translate({224 - x0:.1f} 108)">{word}</g>', "Kizito Woodworks logo")

def stacked(uid, dark=False):
    g0 = BLUE if dark else PAPER
    pal = "paper_on_blue" if dark else "blue_on_paper"
    g, l, s, rc = PAL[pal]
    fg, sub = (PAPER, GOLDL) if dark else (BLUE, BLUE)
    word, x0, x1, top = wordmark(fg, GOLD, sub)
    W = (x1 - x0) + 60
    core = emblem_core(uid, g, l, s, None)
    return svg(W, 420, f'<g transform="translate({W/2:.1f} 130)"><g transform="scale(1.12)">{core}</g></g>'
               f'<g transform="translate({30 - x0:.1f} 350)">{word}</g>', "Kizito Woodworks logo, stacked")

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    out = {
        "k-emblem.svg": emblem("a", "gold_on_blue"),
        "k-emblem-noring.svg": emblem("b", "gold_on_blue", with_ring=False),
        "k-emblem-paper.svg": emblem("c", "blue_on_paper", disc=True),
        "k-mono.svg": emblem("d", "blue_on_paper", with_ring=False, flat=True),
        "k-lockup.svg": lockup("e"),
        "k-lockup-rev.svg": lockup("f", dark=True),
        "k-stacked.svg": stacked("g"),
        "k-stacked-rev.svg": stacked("h", dark=True),
    }
    for n, s in out.items():
        open(os.path.join(OUT, n), "w").write(s)
    print("ok", list(out))
