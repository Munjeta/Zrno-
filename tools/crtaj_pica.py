# Draws the temporary drink illustrations in img/meni/ (one SVG per drink).
# Run from the project folder:  python tools/crtaj_pica.py
# Replace any file later with a real photo and change its path in menu.js.
import math, os, random

OUT = os.path.join(os.path.dirname(__file__), "..", "img", "meni")
W, H, G = 480, 300, 258          # canvas, ground line
OUTL, CER, INK = "#CDB7A0", "#FFFCF7", "#21160F"


def mix(c, t, to="#ffffff"):
    a = [int(c[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(to[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(a, b))


def f(v):
    return f"{v:.1f}".rstrip("0").rstrip(".")


def attrs(fill=None, stroke=None, sw=None, op=None, extra=""):
    s = ""
    if fill is not None: s += f' fill="{fill}"'
    if stroke is not None: s += f' stroke="{stroke}"'
    if sw is not None: s += f' stroke-width="{f(sw)}"'
    if op is not None: s += f' opacity="{op}"'
    return s + extra


def ellipse(cx, cy, rx, ry, **k): return f'<ellipse cx="{f(cx)}" cy="{f(cy)}" rx="{f(rx)}" ry="{f(ry)}"{attrs(**k)}/>'
def circle(cx, cy, r, **k): return f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}"{attrs(**k)}/>'
def rect(x, y, w, h, rx=0, **k): return f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" rx="{f(rx)}"{attrs(**k)}/>'
def path(d, cap="round", **k): return f'<path d="{d}"{attrs(**k)} stroke-linecap="{cap}" stroke-linejoin="round"/>'


class Scene:
    def __init__(self, seed):
        self.els, self.defs, self.n = [], [], 0
        self.rnd = random.Random(seed)

    def add(self, *x): self.els.extend(x)

    def uid(self, p):
        self.n += 1
        return f"{p}{self.n}"

    def shadow(self, cx, rx, y=G + 2):
        self.add(ellipse(cx, y, rx, max(rx * .1, 5), fill=INK, op=.14, extra=' filter="url(#blur)"'))

    def steam(self, cx, y):
        for dx in (-16, 0, 16):
            x = cx + dx
            self.add(path(f"M{f(x)},{f(y)} C{f(x - 9)},{f(y - 12)} {f(x + 9)},{f(y - 22)} {f(x)},{f(y - 36)}",
                          fill="none", stroke="#A58E79", sw=3, op=.45))

    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="44 46 392 245" width="784" height="490">'
                '<defs>'
                '<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7EEE2"/><stop offset="1" stop-color="#EEE1D1"/></linearGradient>'
                '<linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8D7C3"/><stop offset="1" stop-color="#DFC8AF"/></linearGradient>'
                '<linearGradient id="cs" x1="0" y1="0" x2="1" y2="0"><stop offset=".45" stop-color="#21160F" stop-opacity="0"/><stop offset="1" stop-color="#21160F" stop-opacity=".1"/></linearGradient>'
                '<linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset=".6" stop-color="#21160F" stop-opacity="0"/><stop offset="1" stop-color="#21160F" stop-opacity=".12"/></linearGradient>'
                '<filter id="blur" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>'
                + "".join(self.defs) + '</defs>'
                f'<rect width="{W}" height="{H}" fill="url(#bg)"/>'
                f'<rect y="214" width="{W}" height="{H - 214}" fill="url(#tb)"/>'
                f'<rect y="214" width="{W}" height="1.5" fill="#FFFCF7" opacity=".6"/>'
                + "".join(self.els) + "</svg>")


# ---------- vessels ----------
def cup(s, cx, w, h, liq, crema=None, art=None, saucer=True, handle=True, color=CER, steam=False, kind="cup"):
    base = G - (9 if saucer else 0)
    top = base - h
    x0, x1 = cx - w / 2, cx + w / 2
    s.shadow(cx, w * .85 if saucer else w * .62)
    if saucer:
        s.add(ellipse(cx, G - 4, w * .8, 13, fill=color, stroke=OUTL, sw=2),
              ellipse(cx, G - 7, w * .42, 6, fill="none", stroke=OUTL, sw=1.5, op=.6))
    if handle:
        d = f"M{f(x1 - 6)},{f(top + h * .2)} C{f(x1 + w * .32)},{f(top + h * .12)} {f(x1 + w * .3)},{f(top + h * .78)} {f(x1 - w * .1)},{f(top + h * .72)}"
        s.add(path(d, fill="none", stroke=OUTL, sw=14), path(d, fill="none", stroke=color, sw=9))
    if kind == "mug":
        body = f"M{f(x0)},{f(top)} H{f(x1)} V{f(base - 14)} Q{f(x1)},{f(base)} {f(x1 - 14)},{f(base)} H{f(x0 + 14)} Q{f(x0)},{f(base)} {f(x0)},{f(base - 14)} Z"
    else:
        body = f"M{f(x0)},{f(top)} H{f(x1)} C{f(x1)},{f(top + h * .72)} {f(cx + w * .33)},{f(base)} {f(cx + w * .24)},{f(base)} H{f(cx - w * .24)} C{f(cx - w * .33)},{f(base)} {f(x0)},{f(top + h * .72)} {f(x0)},{f(top)} Z"
    s.add(path(body, fill=color, stroke=OUTL, sw=2), path(body, fill="url(#cs)"))
    ry = max(w * .1, 7)
    s.add(ellipse(cx, top, w / 2, ry, fill=color, stroke=OUTL, sw=2),
          ellipse(cx, top + 1.5, w / 2 - 5, ry - 3, fill=liq))
    if crema:
        s.add(ellipse(cx, top + 1.5, w / 2 - 11, ry - 5, fill=crema, op=.9))
    if art:
        a, b = w * .16, ry * .8
        s.add(path(f"M{f(cx)},{f(top + 1.5 + b)} C{f(cx - a * 1.4)},{f(top + 1.5)} {f(cx - a * .6)},{f(top + 1.5 - b * 1.2)} {f(cx)},{f(top + 1.5 - b * .4)} "
                   f"C{f(cx + a * .6)},{f(top + 1.5 - b * 1.2)} {f(cx + a * 1.4)},{f(top + 1.5)} {f(cx)},{f(top + 1.5 + b)} Z", fill=art, op=.95))
    if steam:
        s.steam(cx, top - 16)
    return top


def glass(s, cx, wt, wb, h, layers, fill=.85, base=G, ice=0, bubbles=0, cream=False, straw=None, garnish=None,
          drizzle=None, dots=None, handle=False, stem=False, walls=None, foam=None):
    top = base - h
    shape = (f"M{f(cx - wt / 2)},{f(top)} L{f(cx + wt / 2)},{f(top)} L{f(cx + wb / 2)},{f(base - 7)} "
             f"Q{f(cx + wb / 2)},{f(base)} {f(cx + wb / 2 - 7)},{f(base)} L{f(cx - wb / 2 + 7)},{f(base)} "
             f"Q{f(cx - wb / 2)},{f(base)} {f(cx - wb / 2)},{f(base - 7)} Z")
    cid = s.uid("c")
    s.defs.append(f'<clipPath id="{cid}"><path d="{shape}"/></clipPath>')
    if not stem:
        s.shadow(cx, wb * .75 + 8)
    if handle:
        d = f"M{f(cx + wt / 2 - 4)},{f(top + h * .22)} C{f(cx + wt * .88)},{f(top + h * .15)} {f(cx + wt * .86)},{f(top + h * .78)} {f(cx + wb / 2 - 2)},{f(top + h * .74)}"
        s.add(path(d, fill="none", stroke="#21160F", sw=12, op=.16), path(d, fill="none", stroke="#FFFFFF", sw=8, op=.7))
    s.add(path(shape, fill="#FFFFFF", op=.4))
    bot = base - 7
    lvl = bot - (h - 7) * fill
    g = [f'<g clip-path="url(#{cid})">']
    y, total = bot, sum(x for x, _ in layers)
    for frac, c in layers:
        hh = (bot - lvl) * frac / total
        g.append(rect(cx - wt, y - hh, wt * 2, hh + .6, fill=c))
        y -= hh
    if walls:
        for i in range(5):
            x = cx - wt / 2 + 8 + i * (wt - 16) / 4
            g.append(path(f"M{f(x)},{f(top + 6)} Q{f(x + 7)},{f(top + h * .3)} {f(x - 3)},{f(top + h * .6)}", fill="none", stroke=walls, sw=6, op=.8))
    for i in range(bubbles):
        bx = cx + s.rnd.uniform(-wb / 2 + 8, wb / 2 - 8)
        by = s.rnd.uniform(lvl + 10, bot - 6)
        g.append(circle(bx, by, s.rnd.uniform(1.5, 3.2), fill="none", stroke="#FFFFFF", sw=1.2, op=.75))
    for i in range(ice):
        ix = cx - wt * .26 + (i % 3) * wt * .25 + (i // 3) * 8
        iy = lvl - 6 + (i % 2) * 18 + (i // 3) * 30
        g.append(f'<g transform="rotate({(i * 23) % 40 - 18} {f(ix + 13)} {f(iy + 13)})">'
                 + rect(ix, iy, 27, 27, 6, fill="#FFFFFF", op=.38, stroke="#FFFFFF", sw=1.5) + "</g>")
    g.append(rect(cx - wt, top, wt * 2, h, fill="url(#gs)"))
    g.append(rect(cx - wt, base - 8, wt * 2, 8, fill="#FFFFFF", op=.35))
    g.append("</g>")
    s.add("".join(g))
    wl = wb + (wt - wb) * (base - lvl) / h
    topc = layers[-1][1]
    if fill < .99:
        s.add(ellipse(cx, lvl, wl / 2 - 2, 5, fill=mix(topc, .18)))
    if foam:
        s.add(ellipse(cx, lvl - 1, wl / 2 - 3, 6, fill=foam))
    if straw:
        x_a, y_a, x_b, y_b = cx + wt * .1, lvl + 26, cx + wt * .34, top - 62
        s.add(path(f"M{f(x_a)},{f(y_a)} L{f(x_b)},{f(y_b)}", fill="none", stroke=straw, sw=9),
              path(f"M{f(x_a)},{f(y_a)} L{f(x_b)},{f(y_b)}", fill="none", stroke="#FFFCF7", sw=9, op=.55, cap="butt",
                   extra=' stroke-dasharray="6 9"'))
    s.add(path(f"M{f(cx - wt / 2 + 11)},{f(top + 14)} L{f(cx - wb / 2 + 10)},{f(base - 16)}", fill="none", stroke="#FFFFFF", sw=5, op=.6))
    s.add(path(shape, fill="none", stroke=INK, sw=2, op=.28),
          ellipse(cx, top, wt / 2, 6, fill="none", stroke=INK, sw=2, op=.28))
    if stem:
        s.shadow(cx, wb * .7 + 6)
        s.add(rect(cx - 5, base, 10, G - base - 6, fill="#FFFFFF", op=.7, stroke=INK, sw=1.5),
              ellipse(cx, G - 5, wb * .62, 8, fill="#FFFFFF", op=.75, stroke=INK, sw=1.5))
    if cream:
        for dx, dy, r in [(-.28, .02, .2), (.28, .02, .2), (0, -.1, .25), (-.13, -.28, .16), (.12, -.31, .14), (0, -.46, .09)]:
            s.add(circle(cx + dx * wt, top + dy * wt, r * wt, fill="#FFF8EE", stroke="#E3D0BB", sw=1.5))
    if drizzle:
        yy = top - wt * .1
        s.add(path(f"M{f(cx - wt * .38)},{f(yy + 8)} Q{f(cx - wt * .2)},{f(yy - 14)} {f(cx - wt * .05)},{f(yy + 6)} T{f(cx + wt * .3)},{f(yy)}",
                   fill="none", stroke=drizzle, sw=4.5))
    if dots:
        for i in range(14):
            s.add(circle(cx + s.rnd.uniform(-wt * .32, wt * .32), top - s.rnd.uniform(-2, wt * .32) - (wt * .1 if cream else 0),
                         s.rnd.uniform(1.3, 2.6), fill=dots))
    if garnish:
        kind = garnish[0]
        if kind == "citrus":
            citrus(s, cx + wt / 2 - 8, top + 2, 24, garnish[1], garnish[2])
        elif kind == "mint":
            leaf(s, cx - wt * .1, top - 6, -60, 30); leaf(s, cx - wt * .1, top - 6, -120, 26); leaf(s, cx + wt * .02, top - 4, -85, 22)
        elif kind == "berry":
            raspberry(s, cx + wt * .2, top - 4, 1.1)
    return top, lvl


def bottle(s, cx, h, w, liq, fill, cap, label, tint="#FFFFFF", bubbles=0):
    base, top = G, G - h
    nw = w * .34
    sh, nk = base - h * .58, base - h * .84
    shape = (f"M{f(cx - w / 2)},{f(base - 8)} Q{f(cx - w / 2)},{f(base)} {f(cx - w / 2 + 8)},{f(base)} H{f(cx + w / 2 - 8)} "
             f"Q{f(cx + w / 2)},{f(base)} {f(cx + w / 2)},{f(base - 8)} V{f(sh)} C{f(cx + w / 2)},{f(sh - h * .14)} {f(cx + nw / 2)},{f(nk + h * .05)} {f(cx + nw / 2)},{f(nk)} "
             f"V{f(top + 12)} H{f(cx - nw / 2)} V{f(nk)} C{f(cx - nw / 2)},{f(nk + h * .05)} {f(cx - w / 2)},{f(sh - h * .14)} {f(cx - w / 2)},{f(sh)} Z")
    cid = s.uid("b")
    s.defs.append(f'<clipPath id="{cid}"><path d="{shape}"/></clipPath>')
    s.shadow(cx, w * .62 + 6)
    lvl = base - h * fill
    g = [f'<g clip-path="url(#{cid})">', path(shape, fill=tint, op=.45), rect(cx - w, lvl, w * 2, h, fill=liq, op=.92)]
    for i in range(bubbles):
        g.append(circle(cx + s.rnd.uniform(-w / 2 + 6, w / 2 - 6), s.rnd.uniform(lvl + 8, base - 6), s.rnd.uniform(1.4, 2.8),
                        fill="none", stroke="#FFFFFF", sw=1.1, op=.7))
    g.append(rect(cx - w, top, w * 2, h, fill="url(#gs)"))
    g.append("</g>")
    s.add("".join(g))
    if label:
        ly, lh = base - h * .45, h * .24
        s.add(rect(cx - w / 2, ly, w, lh, fill=label),
              rect(cx - w * .28, ly + lh * .32, w * .56, 4, 2, fill="#FFFCF7", op=.75),
              rect(cx - w * .18, ly + lh * .58, w * .36, 3, 1.5, fill="#FFFCF7", op=.55))
    s.add(path(f"M{f(cx - w / 2 + 9)},{f(sh - 4)} L{f(cx - w / 2 + 9)},{f(base - 14)}", fill="none", stroke="#FFFFFF", sw=5, op=.6),
          path(shape, fill="none", stroke=INK, sw=2, op=.3),
          rect(cx - nw / 2 - 3, top, nw + 6, 16, 3, fill=cap, stroke=INK, sw=1, op=.95))
    for i in range(4):
        s.add(rect(cx - nw / 2 + i * (nw / 3.4) + 1, top + 3, 1.6, 10, fill="#FFFFFF", op=.3))


def can(s, cx, w, h, color, band):
    base, top = G, G - h
    s.shadow(cx, w * .65)
    s.add(rect(cx - w / 2, top + 6, w, h - 6, 10, fill=color),
          rect(cx - w / 2, top + h * .38, w, h * .26, fill=band),
          rect(cx - w / 2, top + 6, w, h - 6, 10, fill="url(#gs)"),
          rect(cx - w / 2 + 8, top + 16, 5, h - 30, 2.5, fill="#FFFFFF", op=.45),
          ellipse(cx, top + 6, w / 2 - 2, 7, fill="#D9D4CE", stroke="#B8B1A9", sw=1.5),
          ellipse(cx + 4, top + 6, 7, 3, fill="#B8B1A9"))


def dzezva(s, cx):
    base, top = G, G - 70
    s.shadow(cx, 42)
    s.add(path(f"M{cx - 52},{top + 10} L{cx - 118},{top - 22}", fill="none", stroke="#6E4A30", sw=9),
          path(f"M{cx - 26},{top} L{cx + 26},{top} L{cx + 38},{base - 6} Q{cx + 38},{base} {cx + 32},{base} H{cx - 32} Q{cx - 38},{base} {cx - 38},{base - 6} Z",
               fill="#B9865B", stroke="#8D6240", sw=2),
          path(f"M{cx - 26},{top} L{cx + 26},{top} L{cx + 38},{base - 6} Q{cx + 38},{base} {cx + 32},{base} H{cx - 32} Q{cx - 38},{base} {cx - 38},{base - 6} Z", fill="url(#cs)"),
          path(f"M{cx + 24},{top + 2} L{cx + 36},{top - 8}", fill="none", stroke="#8D6240", sw=4),
          ellipse(cx, top, 26, 6, fill="#4A2D1C", stroke="#8D6240", sw=2),
          path(f"M{cx - 32},{top + 20} L{cx + 32},{top + 20}", fill="none", stroke="#D7AE84", sw=2, op=.7))


# ---------- props ----------
def bean(s, x, y, sc=1, rot=0):
    s.add(f'<g transform="translate({f(x)} {f(y)}) rotate({rot}) scale({sc})">'
          + ellipse(0, 0, 10, 7, fill="#5E3A24") + path("M-8,0 C-3,-3.5 3,3.5 8,0", fill="none", stroke="#2F1B10", sw=1.8) + "</g>")


def beans(s, pts):
    for x, y, r in pts: bean(s, x, y, 1, r)


def citrus(s, x, y, r, rind, flesh):
    s.add(circle(x, y, r, fill=rind), circle(x, y, r * .86, fill="#FFF6DF"), circle(x, y, r * .78, fill=flesh))
    for i in range(8):
        a = i * math.pi / 4
        s.add(path(f"M{f(x)},{f(y)} L{f(x + math.cos(a) * r * .78)},{f(y + math.sin(a) * r * .78)}", fill="none", stroke="#FFF6DF", sw=1.6, op=.85))
    s.add(circle(x, y, r * .1, fill="#FFF6DF"))


def leaf(s, x, y, rot, ln, c="#8FA46C"):
    s.add(f'<g transform="translate({f(x)} {f(y)}) rotate({rot})">'
          + path(f"M0,0 Q{f(ln * .5)},{f(-ln * .36)} {f(ln)},0 Q{f(ln * .5)},{f(ln * .36)} 0,0 Z", fill=c)
          + path(f"M2,0 L{f(ln - 3)},0", fill="none", stroke="#FFFCF7", sw=1.2, op=.6) + "</g>")


def berry(s, x, y, r, c):
    s.add(circle(x, y, r, fill=c), circle(x - r * .35, y - r * .35, r * .28, fill="#FFFFFF", op=.35))


def raspberry(s, x, y, sc=1, c="#B5414F"):
    for dx, dy in [(-5, 0), (5, 0), (0, -5), (0, 5), (0, 0), (-4, -4), (4, -4), (-4, 4), (4, 4)]:
        s.add(circle(x + dx * sc, y + dy * sc, 4.2 * sc, fill=c), circle(x + dx * sc - 1, y + dy * sc - 1, 1.2 * sc, fill="#FFFFFF", op=.35))


def strawberry(s, x, y, sc=1):
    s.add(f'<g transform="translate({f(x)} {f(y)}) scale({sc})">'
          + path("M0,-10 C13,-13 16,3 0,15 C-16,3 -13,-13 0,-10 Z", fill="#C9505A")
          + "".join(circle(dx, dy, .9, fill="#F3D9A8") for dx, dy in [(-5, -3), (4, -4), (0, 2), (-4, 6), (5, 4), (0, 9)])
          + path("M-8,-11 L0,-7 L8,-11 L4,-14 L0,-11 L-4,-14 Z", fill="#7F9A5C") + "</g>")


def banana(s, x, y, r=13):
    s.add(circle(x, y, r, fill="#F4E6B6", stroke="#E3CD8E", sw=2))
    for i in range(5):
        a = i * 2 * math.pi / 5
        s.add(circle(x + math.cos(a) * r * .35, y + math.sin(a) * r * .35, 1.3, fill="#B99A5A"))


def cookie(s, x, y, r=15):
    s.add(ellipse(x, y + 3, r, r * .45, fill="#E9DCC8"), ellipse(x, y + 5, r, r * .45, fill="#2B201C"),
          rect(x - r, y - 1, r * 2, 4, fill="#F4ECE0"), ellipse(x, y - 1, r, r * .45, fill="#2E2320"),
          ellipse(x, y - 1, r * .65, r * .28, fill="none", stroke="#433530", sw=1.5))


def biscuit(s, x, y, rot=0):
    s.add(f'<g transform="translate({f(x)} {f(y)}) rotate({rot})">' + rect(-22, -9, 44, 18, 4, fill="#D7AB6E", stroke="#BC8F55", sw=1.5)
          + "".join(circle(dx, 0, 1.6, fill="#B5864D") for dx in (-12, -4, 4, 12)) + "</g>")


def peach(s, x, y, r=17):
    s.add(circle(x, y, r, fill="#E8A37C"), circle(x + r * .3, y + r * .2, r * .7, fill="#E39270", op=.6),
          path(f"M{f(x)},{f(y - r)} Q{f(x - r * .4)},{f(y)} {f(x)},{f(y + r * .9)}", fill="none", stroke="#C97A5A", sw=1.6, op=.7))
    leaf(s, x + 2, y - r + 2, -40, 16)


def passion(s, x, y, r=17):
    s.add(circle(x, y, r, fill="#5E3B4C"), circle(x, y, r * .8, fill="#E7B64F"))
    for i in range(9):
        a = i * 2.4
        s.add(circle(x + math.cos(a) * r * .45 * (i % 3 + 1) / 3, y + math.sin(a) * r * .45 * (i % 3 + 1) / 3, 1.8, fill="#2C1E16"))


def choc(s, x, y, c="#3E2518", rot=0):
    s.add(f'<g transform="translate({f(x)} {f(y)}) rotate({rot})">' + rect(-16, -10, 32, 20, 3, fill=c)
          + path("M0,-10 V10 M-16,0 H16", fill="none", stroke=mix(c, .25), sw=1.5) + "</g>")


def sugar(s, x, y):
    s.add(rect(x - 9, y - 9, 18, 18, 2, fill="#FFFFFF", stroke="#E3D3C1", sw=1.5), rect(x - 9, y - 9, 18, 6, 2, fill="#F3EBE0"))


def hazelnut(s, x, y):
    s.add(ellipse(x, y, 10, 11, fill="#A8744A"), path(f"M{x - 10},{y - 3} Q{x},{y - 16} {x + 10},{y - 3} Z", fill="#6E4A30"),
          circle(x - 3, y + 2, 2.4, fill="#FFFFFF", op=.25))


def ice_cube(s, x, y, rot=0):
    s.add(f'<g transform="rotate({rot} {x} {y})">' + rect(x - 12, y - 12, 24, 24, 5, fill="#FFFFFF", op=.6, stroke="#FFFFFF", sw=1.5) + "</g>")


def pineapple(s, x, y):
    s.add(path(f"M{x - 18},{y + 10} L{x + 18},{y + 10} L{x},{y - 18} Z", fill="#EAC96A"),
          path(f"M{x - 20},{y + 10} L{x + 20},{y + 10}", fill="none", stroke="#B98A4A", sw=5))


def ginger(s, x, y):
    s.add(path(f"M{x - 22},{y + 4} Q{x - 18},{y - 10} {x - 6},{y - 4} Q{x},{y - 16} {x + 8},{y - 6} Q{x + 22},{y - 8} {x + 20},{y + 6} Q{x},{y + 12} {x - 22},{y + 4} Z",
               fill="#D8B07C", stroke="#B88F5C", sw=1.5))


def lemongrass(s, x, y):
    for i, (dx, rot) in enumerate([(0, -8), (10, 4)]):
        s.add(f'<g transform="rotate({rot} {x + dx} {y})">' + rect(x + dx - 4, y - 50, 8, 60, 4, fill="#C3C48E", stroke="#A8A970", sw=1) + "</g>")


def teabag(s, x, top):
    s.add(path(f"M{x},{top - 2} Q{x + 24},{top + 8} {x + 30},{top + 40}", fill="none", stroke="#B9A48F", sw=1.5),
          rect(x + 22, top + 40, 18, 22, 2, fill="#FFFCF7", stroke="#CDB7A0", sw=1.5))


# ---------- drinks ----------
def layout(fn):
    return fn


def soda(s, liq, cap, label, tint="#FFFFFF", bubbles=10, garnish=None, glass_ice=3):
    bottle(s, 190, 196, 66, liq, .78, cap, label, tint, bubbles)
    glass(s, 300, 92, 78, 118, [(1, liq)], .78, ice=glass_ice, bubbles=bubbles, garnish=garnish)


D = {}

D["domaca-kafa"] = lambda s: (dzezva(s, 165), cup(s, 300, 82, 56, "#3B2417", crema="#6E4A2E", handle=False),
                               sugar(s, 395, 262), sugar(s, 412, 248), beans(s, [(70, 266, 20), (95, 276, -30)]))
D["espresso-special"] = lambda s: (cup(s, 240, 94, 62, "#3E2416", crema="#9A6238", steam=True),
                                    beans(s, [(110, 262, 15), (132, 276, -40), (95, 280, 70), (360, 270, 30), (382, 258, -15)]))
D["dupli-espresso"] = lambda s: (cup(s, 180, 86, 58, "#3E2416", crema="#9A6238"), cup(s, 300, 86, 58, "#3E2416", crema="#A56A3E"),
                                  beans(s, [(400, 266, 20), (420, 278, -35), (70, 272, 50)]))
D["macchiato"] = lambda s: (s.add(ellipse(240, G - 4, 74, 12, fill=CER, stroke=OUTL, sw=2)),
                            glass(s, 240, 86, 72, 96, [(.55, "#4E2C1A"), (.45, "#F3E7D8")], .95, base=G - 8, foam="#FFF8EE"),
                            beans(s, [(110, 266, 25), (370, 270, -20)]))
D["espresso-sa-mlekom"] = lambda s: (cup(s, 240, 104, 66, "#A97A52", art="#F6EBDD", steam=True), sugar(s, 365, 262),
                                      beans(s, [(105, 268, 10), (125, 280, 60)]))
D["nescafe"] = lambda s: (cup(s, 240, 108, 108, "#9B6D48", crema="#D2B391", saucer=False, kind="mug", color="#F1E6D8", steam=True),
                          beans(s, [(110, 268, 30), (370, 272, -25)]))
D["molinari-decafe"] = lambda s: (cup(s, 240, 94, 62, "#3E2416", crema="#9A6238", color="#E2D1BE"),
                                   beans(s, [(112, 268, -10), (135, 280, 45), (365, 266, 20)]))

D["irish-coffee"] = lambda s: (glass(s, 240, 104, 84, 124, [(.7, "#3A2114"), (.3, "#F6ECDF")], .97, base=G - 46, stem=True, dots="#8A5A3A"),
                               sugar(s, 360, 262), beans(s, [(110, 268, 20), (130, 280, -30)]))
D["mocha"] = lambda s: (glass(s, 240, 98, 80, 150, [(.35, "#4A2A1A"), (.35, "#7A4A2E"), (.3, "#C9A27E")], 1, cream=True, drizzle="#4A2A1A"),
                        choc(s, 110, 266, rot=-12), choc(s, 370, 270, rot=16))
D["ice-coffee"] = lambda s: (glass(s, 240, 98, 80, 156, [(.45, "#6B3F25"), (.55, "#D7B793")], 1, ice=4, cream=True, straw="#8A7462"),
                             ice_cube(s, 115, 264, 15), beans(s, [(370, 268, 25), (392, 280, -20)]))
D["nutella-coffee"] = lambda s: (glass(s, 240, 98, 80, 146, [(.5, "#7C4E30"), (.5, "#C49A72")], .95, walls="#4A2A1A", foam="#E8D3B8", dots="#6B4329"),
                                 hazelnut(s, 112, 266), hazelnut(s, 134, 278), hazelnut(s, 372, 270))
D["caramel-ice"] = lambda s: (glass(s, 240, 112, 92, 128, [(.25, "#B9813F"), (.45, "#E3CBAA"), (.3, "#7A4A2E")], .9, ice=3, straw="#B9813F"),
                              ice_cube(s, 112, 266, -10), ice_cube(s, 372, 268, 20))

D["cajevi"] = lambda s: (glass(s, 240, 104, 92, 102, [(1, "#B5733A")], .85, handle=True),
                         teabag(s, 258, G - 102), s.steam(240, G - 118), citrus(s, 380, 264, 17, "#E2C35A", "#F3E39A"))
D["topla-cokolada"] = lambda s: (cup(s, 240, 112, 104, "#4A2A1A", crema="#5E3725", saucer=False, kind="mug", steam=True),
                                 choc(s, 108, 266, rot=-14), choc(s, 375, 268, "#F2E6D3", 12), choc(s, 395, 282, rot=-6))
D["nesquick"] = lambda s: (cup(s, 240, 108, 100, "#8B5E3C", crema="#C49A72", saucer=False, kind="mug", color="#F4E9DC", steam=True),
                           cookie(s, 112, 268), cookie(s, 372, 270))

D["pomorandza"] = lambda s: (glass(s, 240, 104, 86, 130, [(1, "#E5A03C")], .88, garnish=("citrus", "#D98A2C", "#F0B455")),
                             citrus(s, 105, 266, 22, "#D98A2C", "#F0B455"), citrus(s, 380, 268, 20, "#D98A2C", "#F0B455"))
D["limunada"] = lambda s: (glass(s, 240, 98, 82, 156, [(1, "#F1E4AA")], .9, ice=4, straw="#8A7462", garnish=("citrus", "#DCC14E", "#F2E293")),
                           citrus(s, 108, 266, 20, "#DCC14E", "#F2E293"), leaf(s, 360, 272, -20, 26), leaf(s, 372, 262, 30, 22))
D["limunana"] = lambda s: (glass(s, 240, 98, 82, 156, [(1, "#D9E0A6")], .9, ice=4, straw="#8A7462", garnish=("mint",)),
                           leaf(s, 95, 270, -15, 28), leaf(s, 112, 260, 25, 24), citrus(s, 378, 266, 19, "#DCC14E", "#F2E293"))
D["grejp"] = lambda s: (glass(s, 240, 104, 86, 130, [(1, "#E38C78")], .88, garnish=("citrus", "#E0A06A", "#E98A7A")),
                        citrus(s, 105, 266, 22, "#E0A06A", "#E98A7A"))
D["vitamin-mix"] = lambda s: (glass(s, 240, 104, 86, 134, [(.3, "#E2917A"), (.4, "#E7A445"), (.3, "#EFCB62")], .9, straw="#8A7462"),
                              citrus(s, 100, 266, 18, "#D98A2C", "#F0B455"), citrus(s, 132, 278, 15, "#DCC14E", "#F2E293"), citrus(s, 378, 268, 19, "#E0A06A", "#E98A7A"))
D["malina"] = lambda s: (glass(s, 240, 84, 72, 108, [(1, "#A8414F")], .88, garnish=("berry",)),
                         raspberry(s, 120, 266), raspberry(s, 140, 280, .9), raspberry(s, 365, 270))
D["plazma"] = lambda s: (glass(s, 240, 98, 80, 152, [(1, "#E2CDAA")], 1, cream=True, straw="#8A7462", dots="#C7955A"),
                         biscuit(s, 110, 268, -10), biscuit(s, 372, 270, 12))
D["plazma-banana"] = lambda s: (glass(s, 240, 98, 80, 152, [(1, "#EAD8A6")], 1, cream=True, straw="#8A7462", dots="#C7955A"),
                                banana(s, 108, 268), banana(s, 130, 280, 11), biscuit(s, 372, 270, 12))
D["oreo"] = lambda s: (glass(s, 240, 98, 80, 152, [(1, "#D2C9BD")], 1, bubbles=0, cream=True, straw="#8A7462", dots="#2E2320"),
                       cookie(s, 110, 268), cookie(s, 372, 270), cookie(s, 392, 284, 12))
D["spicy-peachy"] = lambda s: (glass(s, 240, 98, 80, 140, [(1, "#E9A77C")], .92, straw="#8A7462"),
                               peach(s, 110, 264), ginger(s, 375, 272))
D["pinky"] = lambda s: (glass(s, 240, 98, 80, 140, [(1, "#E39AA6")], .9, bubbles=14, straw="#8A7462", garnish=("berry",)),
                        raspberry(s, 115, 268), pineapple(s, 375, 268))
D["blueberry"] = lambda s: (glass(s, 240, 98, 80, 140, [(1, "#7D5C86")], .92, straw="#8A7462", foam="#9A7CA2"),
                            *[berry(s, x, y, 7, "#4E3E6E") for x, y in [(100, 268), (116, 278), (122, 262), (365, 270), (380, 280)]])
D["passion-fruit"] = lambda s: (glass(s, 240, 98, 82, 150, [(1, "#E2AE52")], .9, ice=4, straw="#8A7462", garnish=("citrus", "#DCC14E", "#F2E293")),
                                passion(s, 112, 266), passion(s, 372, 270, 15))
D["strawberry"] = lambda s: (glass(s, 240, 98, 82, 150, [(1, "#D46670")], .9, ice=4, straw="#8A7462", garnish=("citrus", "#DCC14E", "#F2E293")),
                             strawberry(s, 110, 268, 1.2), strawberry(s, 372, 270, 1.1))

D["cockta"] = lambda s: soda(s, "#5A2E1E", "#9E4A3A", "#E9D9C7")
D["coca-cola-coca-cola-zero"] = lambda s: soda(s, "#3A1F17", "#4A3A34", "#D9C6B1")
D["schweppes"] = lambda s: soda(s, "#EDEBCF", "#C9A74A", "#E9D9C7", bubbles=16, garnish=("citrus", "#DCC14E", "#F2E293"))
D["fanta-orange"] = lambda s: soda(s, "#E69336", "#C9762A", "#F3E7D8")
D["sprite"] = lambda s: soda(s, "#E9F0DE", "#8FA46C", "#E9D9C7", tint="#CFE0C4", bubbles=16)
D["negazirani-sokovi"] = lambda s: (glass(s, 140, 78, 66, 104, [(1, "#E0C46A")], .85), glass(s, 240, 78, 66, 104, [(1, "#D06A6E")], .85),
                                    glass(s, 340, 78, 66, 104, [(1, "#6E5280")], .85))
D["ice-tea"] = lambda s: (glass(s, 240, 98, 82, 150, [(1, "#B8743A")], .9, ice=4, straw="#8A7462", garnish=("citrus", "#DCC14E", "#F2E293")),
                          peach(s, 110, 266), leaf(s, 365, 272, -20, 26))
D["orangina"] = lambda s: soda(s, "#EBA640", "#B98A4A", "#F3E7D8", bubbles=6, garnish=("citrus", "#D98A2C", "#F0B455"))
D["red-bull"] = lambda s: (can(s, 185, 58, 150, "#B9BEC6", "#8E97A6"),
                           glass(s, 300, 92, 78, 118, [(1, "#E8D17A")], .78, ice=3, bubbles=10))
D["cedevita"] = lambda s: (glass(s, 240, 104, 86, 130, [(1, "#EFA93C")], .88, bubbles=12, garnish=("citrus", "#DCC14E", "#F2E293")),
                           citrus(s, 105, 266, 20, "#D98A2C", "#F0B455"), citrus(s, 380, 268, 18, "#DCC14E", "#F2E293"))
D["rosa-negazirana"] = lambda s: (bottle(s, 190, 196, 64, "#E8F0F2", .8, "#9DB4C4", None, "#DCE8EE"),
                                  glass(s, 300, 92, 78, 118, [(1, "#EEF4F5")], .78))
D["romerquelle-gazirana"] = lambda s: (bottle(s, 190, 200, 66, "#E3EEF0", .8, "#5E7F96", "#B9CCD8", "#D3E3EA", bubbles=16),
                                       glass(s, 300, 92, 78, 118, [(1, "#EEF4F5")], .78, bubbles=16))
D["romerquelle-limunska-trava"] = lambda s: (bottle(s, 190, 200, 66, "#EEF0D6", .8, "#8FA46C", "#D6D9AE", "#E3EBD8", bubbles=12),
                                             glass(s, 300, 92, 78, 118, [(1, "#F3F2DE")], .78, bubbles=12, garnish=("citrus", "#DCC14E", "#F2E293")),
                                             lemongrass(s, 400, 268))


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for i, (slug, draw) in enumerate(D.items()):
        s = Scene(i + 7)
        draw(s)
        with open(os.path.join(OUT, slug + ".svg"), "w", encoding="utf-8") as fh:
            fh.write(s.svg())
    print(len(D), "slika u", os.path.abspath(OUT))
