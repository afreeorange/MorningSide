"""Render the Trajan glyph atlas consumed by scene.frag.glsl. Run from project root."""

from PIL import Image, ImageDraw, ImageFont

sheet = Image.new("L", (4096, 1024))


def lettering(txt, y, h, w, x=1024, bold=True):
    f = ImageFont.truetype(
        "src/assets/fonts/TrajanPro-" + ("Bold" if bold else "Regular") + ".otf", 224
    )
    l, t, rgt, b = f.getbbox(txt)
    m = Image.new("L", (rgt - l + 12, b - t + 12))
    ImageDraw.Draw(m).text((6 - l, 6 - t), txt, font=f, fill=255)
    m = m.crop(m.getbbox()).resize((w * 2, h * 2), Image.Resampling.LANCZOS)
    sheet.paste(m, (2 * x - w, 2 * y - h))


lettering("THE · LIBRARY · OF · COLUMBIA · UNIVERSITY", 64, 69, 1020)
lettering("MDCCLIV", 64, 44, 138, 161)
lettering("MDCCCXCVII", 64, 44, 163, 1887)
for i, line in enumerate(
    [
        "KING’S · COLLEGE · FOUNDED · IN · THE · PROVINCE · OF · NEW · YORK",
        "BY · ROYAL · CHARTER · IN · THE · REIGN · OF · GEORGE · II",
        "PERPETUATED · AS · COLUMBIA · COLLEGE · BY · THE · PEOPLE · OF · THE · STATE · OF · NEW · YORK",
        "WHEN · THEY · BECAME · FREE · AND · INDEPENDENT   —   MAINTAINED · AND · CHERISHED · FROM · GENERATION · TO · GENERATION",
        "FOR · THE · ADVANCEMENT · OF · THE · PUBLIC · GOOD · AND · THE · GLORY · OF · ALMIGHTY · GOD",
    ]
):
    lettering(line, 144 + i * 24, 17, [1330, 1030, 1580, 1930, 1480][i], bold=False)
lettering(
    "HOMER    HERODOTUS    SOPHOCLES    PLATO    ARISTOTLE    DEMOSTHENES    CICERO    VERGIL",
    320,
    78,
    1932,
)
lettering("A L M A   M A T E R", 448, 54, 1600, bold=False)
sheet.save("src/assets/textures/inscriptions.png", optimize=True)
