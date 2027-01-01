# Generates the background patterns in public/patterns/ (see src/scripts/season.js for when each is shown).
# Usage: python3 scripts/patterns.py tiles public/patterns   |   python3 scripts/patterns.py sheet /tmp/sheet.html (preview)
# Motif library for the background patterns. Each motif is SVG markup centred on 0,0, ~30 units across.
from math import cos, sin, radians as rad
def P(r, a): return (r*cos(rad(a-90)), r*sin(rad(a-90)))
def f(p): return f'{p[0]:.1f} {p[1]:.1f}'

def starfish():
    d=''
    for k in range(5):
        a=k*72
        v0=P(5.5,a-36); tl=P(12.5,a-9); tr=P(12.5,a+9); v1=P(5.5,a+36)
        c0=P(8.5,a-20); c1=P(8.5,a+20)
        if k==0: d+=f'M{f(v0)}'
        d+=f'Q{f(c0)} {f(tl)}A2.4 2.4 0 0 1 {f(tr)}Q{f(c1)} {f(v1)}'
    d+='Z'
    dots=''.join(f'<circle cx="{P(r,k*72)[0]:.1f}" cy="{P(r,k*72)[1]:.1f}" r=".5"/>' for k in range(5) for r in (4.5,7.5,10.3))
    return f'<path d="{d}"/>'+dots+'<circle r=".5"/>'

def seasnail():
    # A whelk: stepped spire of whorls at the top, big body whorl, oval aperture on the right, short canal.
    return ('<path d="M0 -15C1.5 -13.5 3.2 -12.5 3 -11C2.8 -10.6 2.5 -10.4 2.2 -10.3C4.5 -9 6 -7.5 5.8 -5.6C5.6 -5.2 5.2 -5 4.6 -4.9'
            'C8 -3 10 0 9.5 4C9 8 6 11 3 12.5L1.5 16L0 12.8C-5 12 -8.5 8 -8.5 3C-8.5 -1 -6.5 -4 -4.4 -5.4C-5.2 -7 -4.2 -9 -2.2 -10.6C-2.6 -12.4 -1.4 -13.8 0 -15Z"/>'
            '<path d="M-2.2 -10.6C-.5 -9.6 1 -9.8 2.2 -10.3M-4.4 -5.4C-1.5 -3.8 2 -4 4.6 -4.9"/>'
            '<path d="M4.5 -1.5C8 1 7.8 8 3 12.3C1.2 8 1.5 2 4.5 -1.5Z"/>')

def scallop():
    return ('<path d="M-12 3C-14 -9 -6 -13 0 -13C6 -13 14 -9 12 3L5 8H-5Z"/>'
            '<path d="M-3 8V12H3V8M0 8L0 -13M0 8L-6 -11M0 8L6 -11M0 8L-10 -5M0 8L10 -5"/>')

# Christmas
def jheart():  # Danish woven Christmas heart (julehjerte): heart with a diagonal check weave and a handle
    grid=''.join(f'M{c-20} -20L{c+20} 20M{c+20} -20L{c-20} 20' for c in (-4.5,4.5))
    return ('<path d="M0 12L-10 1A6 6 0 0 1 0 -8A6 6 0 0 1 10 1Z"/>'
            f'<path clip-path="url(#jhc)" d="{grid}"/>'
            '<path d="M-3 -6C-3.5 -14 3.5 -14 3 -6"/>')

def xtree():
    return ('<path d="M0 -15L6 -7H3L9 1H4L11 9H-11L-4 1H-9L-3 -7H-6Z"/><path d="M-2 9V14H2V9"/>')
def xstar():
    d='M'+'L'.join(f(P(12 if i%2==0 else 5, i*36)) for i in range(10))+'Z'
    return f'<path d="{d}"/>'
def gift():
    return '<path d="M-10 -3H10V11H-10ZM-11 -8H11V-3H-11ZM0 -8V11M0 -8C-3 -14 -9 -12 -6 -8M0 -8C3 -14 9 -12 6 -8"/>'

# New Year
def firework():
    rays=''.join(f'M{f(P(4,a))}L{f(P(11,a))}' for a in range(0,360,30))
    dots=''.join(f'<circle cx="{P(14,a)[0]:.1f}" cy="{P(14,a)[1]:.1f}" r=".7"/>' for a in range(15,360,30))
    return f'<path d="{rays}"/>'+dots
def flute():
    return ('<path d="M-4 -14H4L3 0C3 3 1 4 0 4C-1 4 -3 3 -3 0Z"/><path d="M0 4V13M-5 14H5"/>'
            '<path d="M-3 -6H3"/><circle cx="-1" cy="-3" r=".6"/><circle cx="1" cy="-9" r=".6"/><circle cx="6" cy="-16" r=".8"/><circle cx="8" cy="-11" r=".6"/>')
def confetti():
    return '<path d="M-10 -6C-7 -9 -4 -3 -1 -6M3 4C6 1 9 7 12 4M-6 8L-3 11M6 -10L9 -8"/><circle cx="-8" cy="4" r=".8"/><circle cx="4" cy="-4" r=".8"/>'

# Easter
def egg():
    return ('<path d="M0 -13C6 -13 10 -3 10 3C10 9 5 13 0 13C-5 13 -10 9 -10 3C-10 -3 -6 -13 0 -13Z"/>'
            '<path d="M-9.6 0L-6 -3L-2 0L2 -3L6 0L9.6 -3M-9.9 5H9.9"/>')
def daffodil():  # front view: six pointed petals and a ruffled trumpet
    pet=''.join(f'<path transform="rotate({a})" d="M0 -4C3 -6 2.5 -11 0 -13.5C-2.5 -11 -3 -6 0 -4Z"/>' for a in range(0,360,60))
    ruff='M'+'L'.join(f(P(4.6 if i%2==0 else 3.6, i*20)) for i in range(18))+'Z'
    return pet+f'<path d="{ruff}"/><circle r="1.6"/>'

def chick():
    return ('<circle cx="0" cy="3" r="8"/><circle cx="3" cy="-7" r="5"/><path d="M7.5 -7.5L11 -6L7.5 -5"/>'
            '<circle cx="4" cy="-8" r=".6"/><path d="M-5 2C-2 5 2 4 3 1M-2 11V14M2 11V14"/>')

# Sankt Hans (midsummer bonfire)
def bonfire():
    return ('<path d="M-11 12L11 6M-11 6L11 12"/>'
            '<path d="M0 7C-7 5 -8 -2 -4 -7C-4 -3 -2 -2 -1 -3C-3 -8 0 -12 3 -14C2 -9 7 -6 7 -1C7 4 4 7 0 7Z"/>'
            '<path d="M0 7C-3 6 -3 2 0 -1C1 2 3 3 3 5"/>')
def sparks():
    return '<circle cx="-6" cy="-6" r=".8"/><circle cx="3" cy="-10" r=".7"/><circle cx="8" cy="-2" r=".8"/><circle cx="-2" cy="4" r=".6"/><path d="M-9 6L-7 3M5 7L7 5"/>'
def sun():  # the midsummer sun
    rays=''.join(f'M{f(P(8,a))}L{f(P(12.5,a))}' for a in range(0,360,45))
    return f'<circle r="5.5"/><path d="{rays}"/>'


# Halloween
def pumpkin():
    return ('<path d="M0 -7C-5 -9 -12 -6 -12 2C-12 9 -6 12 0 11C6 12 12 9 12 2C12 -6 5 -9 0 -7Z"/>'
            '<path d="M0 -7C-4 -3 -4 7 0 11M0 -7C4 -3 4 7 0 11M0 -7L1 -12L3 -12"/>')
def bat():
    return ('<path d="M0 -3C-2 -6 -5 -6 -8 -8C-9 -4 -12 -3 -14 -1C-11 -1 -9 1 -8 3C-6 1 -4 2 -2 3H2C4 2 6 1 8 3C9 1 11 -1 14 -1C12 -3 9 -4 8 -8C5 -6 2 -6 0 -3Z"/>'
            '<path d="M-1.5 -3.5L-2 -6M1.5 -3.5L2 -6"/>')
def ghost():
    return ('<path d="M-8 12V-3C-8 -9 -4 -13 0 -13C4 -13 8 -9 8 -3V12L5 9L2 12L-1 9L-4 12L-6 9Z"/>'
            '<circle cx="-3" cy="-4" r="1.2"/><circle cx="3" cy="-4" r="1.2"/><path d="M-1.5 1C-.5 2 .5 2 1.5 1"/>')

# Fastelavn
def barrel():
    return ('<path d="M-8 -12H8C11 -6 11 6 8 12H-8C-11 6 -11 -6 -8 -12Z"/>'
            '<path d="M-9.6 -6H9.6M-9.6 6H9.6"/><path d="M-3 -12L-5 -17M3 -12L5 -17"/>')
def mask():
    return ('<path d="M-13 -4C-9 -7 -4 -6 0 -3C4 -6 9 -7 13 -4C13 3 8 6 4 5C2 4 1 2 0 2C-1 2 -2 4 -4 5C-8 6 -13 3 -13 -4Z"/>'
            '<path d="M-9 -1C-7 -3 -5 -3 -4 -1C-6 1 -8 1 -9 -1ZM9 -1C7 -3 5 -3 4 -1C6 1 8 1 9 -1Z"/><path d="M13 -4L15 -9"/>')
def ris():  # fastelavnsris: a birch twig with feathers and a ribbon
    return ('<path d="M-2 14L2 -14M0 0L7 -6M1 -7L-5 -12"/>'
            '<path d="M7 -6C10 -10 12 -8 11 -4C10 -2 8 -3 7 -6ZM-5 -12C-9 -14 -10 -11 -8 -9C-6 -8 -5 -10 -5 -12ZM2 -14C1 -18 4 -19 5 -16C5 -14 3 -13 2 -14Z"/>'
            '<path d="M-1 6C-5 5 -7 8 -5 10M-1 6C3 7 5 10 2 11"/>')

# Existing seasons (unchanged)
def snowflake():
    arm='M0 0V-13M0 -8L-4 -11M0 -8L4 -11M0 -4L-3 -6M0 -4L3 -6'
    return ''.join(f'<path transform="rotate({a})" d="{arm}"/>' for a in range(0,360,60))
def snowstar(): return '<path d="M0 -5V5M-4.3 -2.5L4.3 2.5M-4.3 2.5L4.3 -2.5"/>'
def leaf(): return '<path d="M0 -14C9 -8 9 6 0 13C-9 6 -9 -8 0 -14Z"/><path d="M0 -10V18M0 -2L5 -6M0 4L-5 0"/>'
def maple(): return '<path d="M0 -14L3 -7L9 -9L7 -2L13 0L6 4L8 9L2 7L0 12L-2 7L-8 9L-6 4L-13 0L-7 -2L-9 -9L-3 -7Z"/><path d="M0 0V18"/>'
def acorn(): return '<path d="M-6 -2C-6 7 -2 10 0 11C2 10 6 7 6 -2"/><path d="M-7 -2C-7 -6 7 -6 7 -2Z"/><path d="M0 -5V-8"/>'
def flower(): return ''.join(f'<ellipse transform="rotate({a})" cx="0" cy="-6" rx="3.6" ry="6"/>' for a in range(0,360,72))+'<circle r="2.4"/>'
def tulip(): return '<path d="M-6 -10L-3 -6L0 -11L3 -6L6 -10C7 -2 4 2 0 2C-4 2 -7 -2 -6 -10Z"/><path d="M0 2V16M0 11C-3 8 -7 8 -8 9M0 13C3 10 7 10 8 11"/>'
def sprout(): return '<path d="M0 12V0M0 2C-2 -5 -8 -6 -10 -5C-9 0 -4 2 0 2M0 -2C2 -8 7 -10 10 -9C9 -4 5 -2 0 -2"/>'

# pattern name -> (stroke colour, motif functions cycled over the 9 positions, rotate?)
PATTERNS = {
  'winter': ('#d3dbe0', [snowflake, snowflake, snowstar], True),
  'spring': ('#d9dcc2', [flower, tulip, sprout], False),
  'summer': ('#e2d3bb', [scallop, starfish, seasnail], False),
  'fall': ('#e4cfb2', [leaf, maple, acorn], True),
  'christmas': ('#e6cbc6', [jheart, xtree, xstar, gift], False),
  'newyear': ('#dccfae', [firework, flute, confetti], False),
  'easter': ('#e0d9a8', [egg, daffodil, chick], False),
  'sankthans': ('#e6cdb3', [bonfire, sun, sparks], False),
  'halloween': ('#e5cbb0', [pumpkin, bat, ghost], False),
  'fastelavn': ('#dcd0df', [barrel, mask, ris, confetti], False),
}
DEFS='<defs><clipPath id="jhc"><path d="M0 12L-10 1A6 6 0 0 1 0 -8A6 6 0 0 1 10 1Z"/></clipPath></defs>\n'
POS=[(40,50),(150,25),(265,70),(95,140),(210,165),(30,230),(140,260),(270,245),(300,160)]

def tile(name):
    color, motifs, spin = PATTERNS[name]
    body=''
    for i,(x,y) in enumerate(POS):
        m=motifs[i%len(motifs)]
        r=(i*53)%360 if spin else (i*37)%40-20
        body+=f'<g transform="translate({x} {y}) rotate({r})">{m()}</g>\n'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">\n' +
            DEFS+f'<g fill="none" stroke="{color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">\n{body}</g></svg>\n')

if __name__ == '__main__':
    import sys
    if sys.argv[1] == 'sheet':
        # preview: every motif, large and dark
        cells=''
        for j,(name,(c,ms,_)) in enumerate(PATTERNS.items()):
            for i,m in enumerate(ms):
                cells+=f'<g transform="translate({60+i*90} {50+j*80}) scale(2.2)">{m()}</g>'
            cells+=f'<text x="420" y="{55+j*80}" font-size="18" fill="#555" stroke="none" font-family="sans-serif">{name}</text>'
        open(sys.argv[2],'w').write(f'<html><body style="margin:0;background:#f5ede1"><svg width="560" height="820">'+DEFS+f'<g fill="none" stroke="#6b5a45" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">{cells}</g></svg></body></html>')
    else:
        for name in PATTERNS: open(f'{sys.argv[2]}/{name}.svg','w').write(tile(name))
