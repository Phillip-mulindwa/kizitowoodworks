"""Kizito Woodworks: crafted hammer + screwdriver mark (keeps the flyer's tools, with depth)."""
import sys, os, math
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "build.py")).read()
exec(SRC.split("os.makedirs(OUT")[0])  # reuse text(), tick(), colours, measured()

def defs(p):
    """Gradients. p = id prefix so several SVGs can share one page."""
    return f'''<defs>
<linearGradient id="{p}wood" x1="0" y1="-1" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#E2BD86"/><stop offset=".45" stop-color="#C08F55"/><stop offset="1" stop-color="#8A5A2E"/></linearGradient>
<linearGradient id="{p}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1DFB4"/><stop offset=".42" stop-color="#C6A46A"/><stop offset=".7" stop-color="#9C7A43"/><stop offset="1" stop-color="#D9C08E"/></linearGradient>
<linearGradient id="{p}goldv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3E3BC"/><stop offset=".5" stop-color="#B99555"/><stop offset="1" stop-color="#7E6233"/></linearGradient>
<linearGradient id="{p}steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F2ED"/><stop offset=".5" stop-color="#B9B4AB"/><stop offset="1" stop-color="#6F6A62"/></linearGradient>
<linearGradient id="{p}blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A78B8"/><stop offset=".45" stop-color="#1F3D6E"/><stop offset="1" stop-color="#0C1A33"/></linearGradient>
<radialGradient id="{p}glow" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#2A4C83"/><stop offset="1" stop-color="#0C1A33"/></radialGradient>
</defs>'''

def hammer(p):
    """Drawn pointing right along +x, handle start at x=0. Head centred at x~150."""
    return f'''<g>
<rect x="0" y="-7.5" width="150" height="15" rx="7.5" fill="url(#{p}wood)"/>
<path d="M12 -2.5C48 -4 80 -1 118 -3M18 2.8C60 1 92 4 132 2" stroke="#7A4E26" stroke-width=".9" fill="none" opacity=".55"/>
<rect x="4" y="-7.5" width="34" height="15" rx="7.5" fill="#0C1A33" opacity=".22"/>
<path d="M2 -5.5H150" stroke="#F5DDB0" stroke-width="1.4" opacity=".7"/>
<path d="M138 -40H162V-14H138Z" fill="url(#{p}gold)"/>
<path d="M134 -48H166V-38H134Z" fill="url(#{p}goldv)"/>
<path d="M134 -48H166" stroke="#FBF1D6" stroke-width="1.6"/>
<path d="M138 -14H162L164 10H136Z" fill="url(#{p}gold)"/>
<path d="M136 10H164C166 26 160 40 146 52L141 47C150 36 152 24 150 14Z" fill="url(#{p}goldv)"/>
<path d="M150 10C152 24 156 34 168 44L162 50C150 40 146 26 146 12Z" fill="url(#{p}goldv)" opacity=".85"/>
<path d="M162 -40V10" stroke="#6E5530" stroke-width="2" opacity=".55"/>
<path d="M139 -40V10" stroke="#FBF1D6" stroke-width="1.4" opacity=".8"/>
</g>'''

def screwdriver(p):
    """Pointing right, handle at x=0..62, blade tip at x~170."""
    flutes = "".join(f'<path d="M{x} -9.5V9.5" stroke="#0C1A33" stroke-width="2.2" opacity=".55"/>' for x in (14, 24, 34, 44))
    return f'''<g>
<rect x="0" y="-11" width="62" height="22" rx="9" fill="url(#{p}blue)"/>
{flutes}
<path d="M5 -7H56" stroke="#9DBBE6" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>
<rect x="60" y="-9" width="9" height="18" rx="2" fill="url(#{p}goldv)"/>
<rect x="68" y="-3.6" width="86" height="7.2" fill="url(#{p}steel)"/>
<path d="M68 -2.4H154" stroke="#FFFFFF" stroke-width="1.1" opacity=".8"/>
<path d="M154 -3.6L170 -2V2L154 3.6Z" fill="url(#{p}steel)"/>
<path d="M168 -2.2H171V2.2H168Z" fill="#5E5A53"/>
</g>'''

def tools(p, scale=1.0):
    """Crossed: hammer head top-right, screwdriver tip top-left, crossing at origin."""
    sh = lambda g: f'<g transform="translate(3 5)" opacity=".28" style="filter:none">{g}</g>'
    h = f'<g transform="rotate(-45) translate(-88 0)">{hammer(p)}</g>'
    s = f'<g transform="rotate(-135) translate(-90 0)">{screwdriver(p)}</g>'
    shadow = f'<g transform="translate(4 6)" fill="#000" opacity=".25"><g transform="rotate(-45) translate(-88 0)"><rect x="0" y="-7.5" width="150" height="15" rx="7.5"/><path d="M134 -48H166V10H136Z"/></g></g>'
    return f'<g transform="scale({scale})">{shadow}{s}{h}</g>'

def ring(r, col, n=60):
    """Measuring-tape ring: a tick every 6 degrees, longer every 30."""
    t = []
    for i in range(n):
        a = math.radians(i * 360 / n - 90)
        L = 9 if i % 5 == 0 else 4.5
        x1, y1 = r * math.cos(a), r * math.sin(a)
        x2, y2 = (r - L) * math.cos(a), (r - L) * math.sin(a)
        t.append(f'M{x1:.2f} {y1:.2f}L{x2:.2f} {y2:.2f}')
    return f'<circle r="{r}" fill="none" stroke="{col}" stroke-width="1.6"/><path d="{"".join(t)}" stroke="{col}" stroke-width="1.3"/>'

def badge(p, ground="blue"):
    S = 240
    bg = f'url(#{p}glow)' if ground == "blue" else PAPER
    rc = GOLD
    inner = BLUE if ground == "paper" else None
    body = defs(p) + f'<rect width="{S}" height="{S}" fill="none"/><g transform="translate(120 120)"><circle r="116" fill="{bg}"/>{ring(104, rc)}' + \
        (f'<circle r="116" fill="none" stroke="{BLUE}" stroke-width="2"/>' if ground == "paper" else '') + \
        f'{tools(p, 1.0)}</g>'
    return svg(S, S, body, "Kizito Woodworks emblem: crossed hammer and screwdriver inside a measuring ring")

def open_mark(p):
    body = defs(p) + f'<g transform="translate(120 112)">{tools(p, .95)}</g>'
    return svg(240, 230, body, "Kizito Woodworks: crossed hammer and screwdriver")

def flat_mark(col):
    """One-colour silhouette for stamps, embroidery, engraving."""
    h = f'<g transform="rotate(-45) translate(-88 0)"><rect x="0" y="-7.5" width="150" height="15" rx="7.5"/><path d="M134 -48H166V-38H162V-14L164 10C166 26 160 40 146 52L141 47C150 36 152 24 150 14H136L138 -14V-38H134Z"/><path d="M150 10C152 24 156 34 168 44L162 50C150 40 146 26 146 12Z"/></g>'
    s = f'<g transform="rotate(-135) translate(-90 0)"><rect x="0" y="-11" width="62" height="22" rx="9"/><rect x="60" y="-9" width="9" height="18" rx="2"/><rect x="68" y="-3.6" width="86" height="7.2"/><path d="M154 -3.6L170 -2V2L154 3.6Z"/></g>'
    return svg(240, 230, f'<g transform="translate(120 112)" fill="{col}"><g transform="rotate(0)">{s}</g><g stroke="{PAPER}" stroke-width="5">{h}</g>{h}</g>', "Kizito Woodworks one-colour mark")

def lockup(p, fg, accent, sub, ground):
    """Emblem left, Measured wordmark right."""
    d, w, b = text("Kizito", "zr", 120, 0, 0)
    x0, x1 = b[0], b[2]
    yd = 46
    dw, _, db = text("WOODWORKS", "gm", 19, (x0 + x1) / 2, yd + 7, track=0.34, anchor="middle")
    g = 13
    word = (f'<path d="{d}" fill="{fg}"/><path d="{dw}" fill="{sub}"/>'
            f'<path d="M{x0:.1f} {yd}H{db[0]-g:.1f}M{db[2]+g:.1f} {yd}H{x1:.1f}" stroke="{accent}" stroke-width="1.8"/>'
            f'<path d="M{x0:.1f} {yd-12}V{yd+12}M{x1:.1f} {yd-12}V{yd+12}" stroke="{accent}" stroke-width="1.2"/>'
            + tick(x0, yd, 7, accent, 2.2) + tick(x1, yd, 7, accent, 2.2))
    em_bg = f'url(#{p}glow)' if ground == "blue" else BLUE
    emblem = f'<g transform="translate(95 95)"><circle r="92" fill="{em_bg}"/>{ring(82, GOLD)}{tools(p, .78)}</g>'
    W = 190 + 36 + (x1 - x0) + 24
    body = defs(p) + emblem + f'<g transform="translate({226 - x0:.1f} {108:.1f})">{word}</g>'
    return svg(W, 190, body, "Kizito Woodworks logo")

def stacked(p, fg, accent, sub):
    d, w, b = text("Kizito", "zr", 120, 0, 0)
    x0, x1 = b[0], b[2]
    cx = (x0 + x1) / 2
    yd = 46
    dw, _, db = text("WOODWORKS", "gm", 19, cx, yd + 7, track=0.34, anchor="middle")
    g = 13
    word = (f'<path d="{d}" fill="{fg}"/><path d="{dw}" fill="{sub}"/>'
            f'<path d="M{x0:.1f} {yd}H{db[0]-g:.1f}M{db[2]+g:.1f} {yd}H{x1:.1f}" stroke="{accent}" stroke-width="1.8"/>'
            f'<path d="M{x0:.1f} {yd-12}V{yd+12}M{x1:.1f} {yd-12}V{yd+12}" stroke="{accent}" stroke-width="1.2"/>'
            + tick(x0, yd, 7, accent, 2.2) + tick(x1, yd, 7, accent, 2.2))
    W = (x1 - x0) + 60
    body = defs(p) + f'<g transform="translate({W/2:.1f} 118)">{tools(p, 1.12)}</g><g transform="translate({30 - x0:.1f} 318)">{word}</g>'
    return svg(W, 390, body, "Kizito Woodworks logo, stacked")

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    out = {
        "t-badge.svg": badge("a", "blue"),
        "t-badge-paper.svg": badge("b", "paper"),
        "t-open.svg": open_mark("c"),
        "t-flat.svg": flat_mark(BLUE),
        "t-lockup.svg": lockup("d", BLUE, GOLD, BLUE, "paper"),
        "t-lockup-rev.svg": lockup("e", PAPER, GOLD, GOLDL, "blue"),
        "t-stacked.svg": stacked("f", BLUE, GOLD, BLUE),
        "t-stacked-rev.svg": stacked("g", PAPER, GOLD, GOLDL),
    }
    for n, s in out.items():
        open(os.path.join(OUT, n), "w").write(s)
    print("ok", list(out))
