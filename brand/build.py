"""Build Kizito Woodworks logo concepts as pure-vector SVGs (text converted to outlines)."""
import sys, os
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FD = sys.argv[1]
OUT = sys.argv[2]
FONTS = {"zr": "f1.ttf", "zi": "f2.ttf", "zb": "f3.ttf", "gr": "f4.ttf", "gm": "f5.ttf", "gs": "f6.ttf"}
_cache = {}

def load(k):
    if k not in _cache:
        p = os.path.join(FD, FONTS[k])
        blob = hb.Blob.from_file_path(p)
        _cache[k] = (TTFont(p), hb.Font(hb.Face(blob)))
    return _cache[k]

def text(s, k, size, x=0, y=0, track=0.0, anchor="start"):
    """Return (path_d, width, (xmin,ymin,xmax,ymax)) with baseline at y."""
    tt, font = load(k)
    upm = tt["head"].unitsPerEm
    sc = size / upm
    buf = hb.Buffer(); buf.add_str(s); buf.guess_segment_properties()
    hb.shape(font, buf, {"kern": True, "liga": True})
    gs = tt.getGlyphSet(); order = tt.getGlyphOrder()
    pos = []; cx = 0
    for info, p in zip(buf.glyph_infos, buf.glyph_positions):
        pos.append((order[info.codepoint], cx + p.x_offset))
        cx += p.x_advance + track * upm
    width = (cx - track * upm) * sc
    ox = x - (width / 2 if anchor == "middle" else width if anchor == "end" else 0)
    pen = SVGPathPen(gs, lambda v: f"{v:.1f}")
    bp = BoundsPen(gs)
    for name, gx in pos:
        t = (sc, 0, 0, -sc, ox + gx * sc, y)
        gs[name].draw(TransformPen(pen, t))
        gs[name].draw(TransformPen(bp, t))
    return pen.getCommands(), width, bp.bounds

BLUE, INK, PAPER, GOLD, GOLDL, MAROON = "#14284B", "#0C1A33", "#F7F3EC", "#B08D57", "#D8C39A", "#7A3B3F"

def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{body}</svg>')

def tick(x, y, s, col, sw):
    """Architectural 45-degree dimension tick."""
    return f'<path d="M{x-s:.1f} {y+s:.1f}L{x+s:.1f} {y-s:.1f}" stroke="{col}" stroke-width="{sw}" stroke-linecap="square"/>'

# ---------- Concept 1: The Measured Mark ----------
def measured(fg, accent, sub=None):
    sub = sub or fg
    d, w, b = text("Kizito", "zr", 160, 0, 0)
    x0, x1 = b[0], b[2]
    top = b[1]
    pad = 24
    yb = 0  # baseline
    yd = 58  # dimension line y
    dw_d, dw_w, dw_b = text("WOODWORKS", "gm", 25, (x0 + x1) / 2, yd + 9, track=0.34, anchor="middle")
    gap = 16
    lx0 = dw_b[0] - gap; lx1 = dw_b[2] + gap
    body = (f'<path d="{d}" fill="{fg}"/>'
            f'<path d="{dw_d}" fill="{sub}"/>'
            f'<path d="M{x0:.1f} {yd}H{lx0:.1f}M{lx1:.1f} {yd}H{x1:.1f}" stroke="{accent}" stroke-width="2.2"/>'
            f'<path d="M{x0:.1f} {yd-16}V{yd+16}M{x1:.1f} {yd-16}V{yd+16}" stroke="{accent}" stroke-width="1.4"/>'
            + tick(x0, yd, 9, accent, 2.6) + tick(x1, yd, 9, accent, 2.6))
    vb_x, vb_y = x0 - pad, top - pad
    W, H = (x1 - x0) + 2 * pad, (yd + 22 - top) + 2 * pad
    return svg(W, H, f'<g transform="translate({-vb_x:.1f} {-vb_y:.1f})">{body}</g>', "Kizito Woodworks")

def measured_icon(bg, fg, accent, rounded=0):
    d, w, b = text("K", "zr", 150, 0, 0)
    cx = (b[0] + b[2]) / 2; cy = (b[1] + b[3]) / 2
    S = 200
    body = (f'<rect width="{S}" height="{S}" rx="{rounded}" fill="{bg}"/>'
            f'<g transform="translate({S/2-cx+2:.1f} {S/2-cy-8:.1f})"><path d="{d}" fill="{fg}"/></g>'
            f'<path d="M46 166H154" stroke="{accent}" stroke-width="3"/>'
            + tick(46, 166, 7, accent, 3.4) + tick(154, 166, 7, accent, 3.4))
    return svg(S, S, body, "Kizito Woodworks icon")

# ---------- Concept 2: The Joint (stroke monogram) ----------
def joint_mark(col, accent, sw=9):
    # One continuous line: the K's upper arm runs straight on into the W.
    # The K's leg runs parallel to the W's first stroke, like two boards of a joint.
    p = (f'<g fill="none" stroke="{col}" stroke-width="{sw}" stroke-linejoin="bevel" stroke-linecap="butt">'
         f'<path d="M14 136V14"/>'
         f'<path d="M14 92L62 14L84 136L106 62L128 136L150 14"/>'
         f'<path d="M33 61L47 136"/>'
         f'</g>'
         f'<rect x="{62-sw*0.8:.1f}" y="{14-sw*0.8:.1f}" width="{sw*1.6:.1f}" height="{sw*1.6:.1f}" transform="rotate(45 62 14)" fill="{accent}"/>'
         f'<path d="M14 154H150" stroke="{accent}" stroke-width="1.6"/>'
         + tick(14, 154, 5, accent, 2) + tick(150, 154, 5, accent, 2))
    return p

def joint(fg, accent, sub=None):
    sub = sub or fg
    k_d, kw_, kb = text("KIZITO", "gs", 46, 186, 72, track=0.16)
    w_d, ww_, wb = text("WOODWORKS", "gm", 20.5, 187, 114, track=0.47)
    body = f'<g transform="translate(0 0)">{joint_mark(fg, accent)}</g><path d="{k_d}" fill="{fg}"/><path d="{w_d}" fill="{sub}"/>'
    W = max(kb[2], wb[2]) + 24
    return svg(W, 170, f'<g transform="translate(10 10)">{body}</g>', "Kizito Woodworks")

def joint_icon(bg, fg, accent):
    return svg(200, 200, f'<rect width="200" height="200" fill="{bg}"/><g transform="translate(18 20)">{joint_mark(fg, accent, 10)}</g>', "Kizito Woodworks icon")

# ---------- Concept 3: The Title Block ----------
def titleblock(fg, accent, bg="none"):
    k_d, _, kb = text("Kizito Woodworks", "zr", 44, 150, 62)
    s_d, _, sb = text("FURNITURE · JOINERY · INTERIORS", "gm", 12.5, 152, 112, track=0.22)
    n_d, _, nb = text("DWG 001", "gm", 12, 152, 149, track=0.2)
    r_d, _, rb = text("UGANDA", "gm", 12, 0, 149, track=0.2)
    W = max(kb[2], sb[2]) + 26
    rx = W - 14 - (rb[2] - rb[0])
    r_d, _, _ = text("UGANDA", "gm", 12, rx, 149, track=0.2)
    kk, _, kkb = text("K", "zr", 104, 0, 0)
    kx = 65 - (kkb[0] + kkb[2]) / 2; ky = 82 - (kkb[1] + kkb[3]) / 2
    body = (f'<rect x="1" y="1" width="{W-2:.1f}" height="164" fill="{bg}" stroke="{fg}" stroke-width="2"/>'
            f'<path d="M130 1V165M130 88H{W-1:.1f}M130 126H{W-1:.1f}" stroke="{fg}" stroke-width="1.2"/>'
            f'<g transform="translate({kx:.1f} {ky:.1f})"><path d="{kk}" fill="{fg}"/></g>'
            f'<path d="M22 140H108" stroke="{accent}" stroke-width="2"/>' + tick(22, 140, 6, accent, 2.4) + tick(108, 140, 6, accent, 2.4) +
            f'<path d="{k_d}" fill="{fg}"/><path d="{s_d}" fill="{accent}"/><path d="{n_d}" fill="{fg}"/><path d="{r_d}" fill="{fg}"/>')
    return svg(W, 166, body, "Kizito Woodworks title block")

# flyer heading pieces
def piece(s, k, size, col, track=0.0):
    d, w, b = text(s, k, size, 0, 0, track=track)
    return svg(b[2] - b[0] + 4, b[3] - b[1] + 4, f'<g transform="translate({-b[0]+2:.1f} {-b[1]+2:.1f})"><path d="{d}" fill="{col}"/></g>', s)

os.makedirs(OUT, exist_ok=True)
files = {
 "c1-primary.svg": measured(BLUE, GOLD),
 "c1-reverse.svg": measured(PAPER, GOLD, GOLDL),
 "c1-icon.svg": measured_icon(BLUE, PAPER, GOLD),
 "c1-icon-light.svg": measured_icon(PAPER, BLUE, GOLD),
 "c2-primary.svg": joint(BLUE, GOLD),
 "c2-reverse.svg": joint(PAPER, GOLD, GOLDL),
 "c2-icon.svg": joint_icon(BLUE, PAPER, GOLD),
 "c3-primary.svg": titleblock(BLUE, GOLD),
 "c3-reverse.svg": titleblock(PAPER, GOLDL),
}
for n, s in files.items():
    open(os.path.join(OUT, n), "w").write(s)
print("ok", list(files))
