#!/usr/bin/env python3
"""
Builds `src/fonts/pixel.woff2`, the pixel font of the settings drawn on the site, in the shape
of the game's own. Two fonts by Idrees Hassan, both under the SIL Open Font License (their text:
`src/fonts/OFL.txt`), give its letters:

- Minecraft-Font, https://github.com/IdreesInc/Minecraft-Font: the Western European ones;
- Monocraft, https://github.com/IdreesInc/Monocraft: the others (Polish, Turkish, Cyrillic...),
  taken out of their fixed width.

Run again only to add letters: `pip install fonttools brotli`, then
`python3 scripts/pixel-font.py <Minecraft.otf> <folder of @fontsource/monocraft's files>`.
One pixel is an eighth of the font size: 8, 16 or 24 px keep it sharp.
"""

import sys
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

PIXEL = 125
OUT = Path(__file__).parent.parent / 'src/fonts/pixel.woff2'

# Letters whose fixed-width drawing does not suit a font of varying widths.
DRAWN = {
    'ı': (['1', '1', '1', '1', '1'], 0),
    'ł': (['010', '010', '011', '110', '010', '010', '001'], 0),
    '’': (['1', '1'], 5),
    '‘': (['1', '1'], 5),
    '…': (['10101'], 0),
    '·': (['1'], 3),
}
# Cyrillic letters drawn as Latin ones, as in the game.
SAME = dict(zip('АВЕКМНОРСТХІЇЅЈаеорсухіїѕј', 'ABEKMHOPCTXIÏSJaeopcyxiïsj'))
SAME |= {'–': '-', '\u2010': '-', '\u2011': '-', '\u202f': ' ', '\u00a0': ' '}
SPACE = 3


def polygons(font, glyph):
    glyphs = font.getGlyphSet()
    pen = DecomposingRecordingPen(glyphs)
    glyphs[glyph].draw(pen)
    out = []
    for op, args in pen.value:
        if op == 'moveTo':
            out.append([args[0]])
        elif op == 'lineTo':
            out[-1].append(args[0])
    return out


def inside(shapes, x, y):
    """Nonzero winding, for shapes made of horizontal and vertical lines."""
    winding = 0
    for shape in shapes:
        for (x0, y0), (x1, y1) in zip(shape, shape[1:] + shape[:1]):
            if x0 == x1 and x0 > x and min(y0, y1) < y < max(y0, y1):
                winding += 1 if y1 > y0 else -1
    return winding != 0


def pixels(font, glyph, size):
    """The filled pixels of a glyph, from its left edge: a set of (column, row), row 0 on the line."""
    shapes = polygons(font, glyph)
    points = [p for shape in shapes for p in shape]
    if not points:
        return set()
    left, right = min(p[0] for p in points), max(p[0] for p in points)
    low, high = min(p[1] for p in points) // size, max(p[1] for p in points) // size + 1
    return {
        (col, row)
        for col in range(round((right - left) / size))
        for row in range(low, high + 1)
        if inside(shapes, left + (col + 0.5) * size, (row + 0.5) * size)
    }


def outline(filled):
    """The edges of the filled pixels, joined into closed shapes: no seam between two pixels."""
    edges = {}
    for x, y in filled:
        for other, a, b in (
            ((x, y + 1), (x, y + 1), (x + 1, y + 1)),
            ((x + 1, y), (x + 1, y + 1), (x + 1, y)),
            ((x, y - 1), (x + 1, y), (x, y)),
            ((x - 1, y), (x, y), (x, y + 1)),
        ):
            if other not in filled:
                edges.setdefault(a, []).append(b)
    pen = TTGlyphPen(None)
    while edges:
        start = at = next(iter(edges))
        path, heading = [start], None
        while True:
            # Where two shapes touch by a corner, turn right: each keeps its own outline.
            turns = edges[at]
            nxt = turns[0]
            if len(turns) > 1 and heading:
                right = (heading[1], -heading[0])
                nxt = next((t for t in turns if (t[0] - at[0], t[1] - at[1]) == right), nxt)
            turns.remove(nxt)
            if not turns:
                del edges[at]
            heading, at = (nxt[0] - at[0], nxt[1] - at[1]), nxt
            if at == start:
                break
            path.append(at)
        corners = [
            p
            for before, p, after in zip(path[-1:] + path[:-1], path, path[1:] + path[:1])
            if not (before[0] == p[0] == after[0] or before[1] == p[1] == after[1])
        ]
        pen.moveTo((corners[0][0] * PIXEL, corners[0][1] * PIXEL))
        for x, y in corners[1:]:
            pen.lineTo((x * PIXEL, y * PIXEL))
        pen.closePath()
    return pen.glyph()


def main(minecraft, monocraft):
    letters = {}
    for subset in ('extra', 'latin', 'cyrillic'):
        font = TTFont(Path(monocraft) / f'monocraft-{subset}-400-normal.woff2')
        for code, glyph in font.getBestCmap().items():
            if 0x20 < code < 0x180 or 0x400 <= code < 0x492 or 0x2010 < code < 0x2030 or code == 0x221E:
                letters[chr(code)] = pixels(font, glyph, 120)
    font = TTFont(minecraft)
    for code, glyph in font.getBestCmap().items():
        if code < 0x180 or code == 0x20AC:
            letters[chr(code)] = pixels(font, glyph, 2)
    for letter, (rows, low) in DRAWN.items():
        letters[letter] = {
            (x, low + len(rows) - 1 - y) for y, row in enumerate(rows) for x, on in enumerate(row) if on == '1'
        }
    for letter, same in SAME.items():
        letters[letter] = letters[same]
    letters = {c: p for c, p in letters.items() if p or c in ' \u00a0\u202f'}

    names = {c: f'uni{ord(c):04X}' for c in sorted(letters)}
    build = FontBuilder(8 * PIXEL, isTTF=True)
    build.setupGlyphOrder(['.notdef', *names.values()])
    build.setupCharacterMap({ord(c): n for c, n in names.items()})
    glyphs, widths = {}, {}
    for letter, name in names.items():
        filled = letters[letter]
        width = max((x for x, _ in filled), default=SPACE - 1) + 1
        glyphs[name], widths[name] = outline(filled), ((width + 1) * PIXEL, 0)
    glyphs['.notdef'], widths['.notdef'] = TTGlyphPen(None).glyph(), (4 * PIXEL, 0)
    build.setupGlyf(glyphs)
    build.setupHorizontalMetrics(widths)
    # The letters are 7 pixels high: as much room above them as below the line.
    build.setupHorizontalHeader(ascent=8 * PIXEL, descent=-1 * PIXEL)
    build.setupNameTable(
        {
            'copyright': 'Copyright (c) 2022, Idrees Hassan (Minecraft-Font and Monocraft)',
            'familyName': 'LH Pixel',
            'styleName': 'Regular',
            'licenseDescription': 'SIL Open Font License, Version 1.1',
            'licenseInfoURL': 'https://scripts.sil.org/OFL',
        }
    )
    build.setupOS2(sTypoAscender=8 * PIXEL, sTypoDescender=-PIXEL, usWinAscent=10 * PIXEL, usWinDescent=2 * PIXEL)
    build.setupPost()
    build.font.flavor = 'woff2'
    build.save(OUT)
    print(f'{OUT}: {len(letters)} letters, {OUT.stat().st_size} bytes')


main(*sys.argv[1:])
