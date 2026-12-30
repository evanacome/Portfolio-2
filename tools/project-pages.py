"""Makes one page per project from project.html, so that a shared link shows
that project's own picture and title. Run it from the site folder after any
change to project.html:  python3 tools/project-pages.py"""
import html, pathlib, re

SITE = "https://evanacome.com/"
PAGES = {
    "sana-nova": ("sana-nova", "Sana Nova", "A health research center in Charlotte. Two lab wings rise above a public garden, and a path through medicinal plants leads to the greenhouse."),
    "limen-station": ("wave-station", "Limen Station", "A proposal for Charlotte Gateway Station. A crossing between Third Ward and Uptown widens into a station hall beside a public park."),
    "velare": ("velare", "Velare", "An addition to the Carolina Theatre in Charlotte. White fins part like a curtain at the lobby and balconies."),
    "catasta": ("catasta", "Catasta", "Single-room occupancy housing in Wilmore, Charlotte, stacked around an open market court."),
    "paramorphic": ("paramorphic", "Paramorphic", "A chemistry exhibit built at the scale of a child. Timber frames and taut strings form a bench, a display and a canopy."),
    "water-cherry": ("water-cherry", "Water Cherry House", "A case study of Kengo Kuma’s house around a pond, reconstructed from photographs."),
    "mercato-trigario": ("mercato-trigario", "Mercato Trigario", "A market hall and garden in Rome. Eight brick roofs rise and fall between the Tiber and Via Giulia, with one open road running through."),
    "the-rise": ("the-rise", "The Rise", "A Hurricane Helene memorial for Chimney Rock, North Carolina. Vertical ribs trace the ridgeline and curve around a place to sit."),
    "garden-veils": ("garden-veils", "Garden Veils", "A sculpture for the garden walk at Spirit Square in Charlotte. Metal pipes lean and part like a veil."),
    "schwarz-diamond": ("schwarz-diamond", "Schwarz Diamond", "A curved surface scripted in Grasshopper, repeated into walls, then cut into flat strips and built."),
}
root = pathlib.Path(__file__).resolve().parent.parent
source = (root / "project.html").read_text()

def tag(text, name, value):
    text, n = re.subn(r'(<meta property="%s" content=")[^"]*' % re.escape(name), lambda m: m[1] + html.escape(value, quote=True), text)
    assert n == 1, name
    return text

for page, (slug, title, note) in PAGES.items():
    text = source.replace('<html lang="en">', f'<html lang="en" data-work="{slug}">', 1)
    text = text.replace("<title>Project | Evan Acome</title>", f'<title>{title} | Evan Acome</title>\n  <meta name="description" content="{html.escape(note, quote=True)}">', 1)
    for name, value in {"og:url": SITE + page + ".html", "og:title": f"{title} | Evan Acome", "og:description": note,
                        "og:image": SITE + f"assets/share/{page}.jpg", "og:image:alt": f"{title}, a project by Evan Acome"}.items():
        text = tag(text, name, value)
    text = text.replace("<head>", "<head>\n  <!-- Made by tools/project-pages.py. Edit project.html instead. -->", 1)
    (root / f"{page}.html").write_text(text)
print("made", len(PAGES), "pages")
