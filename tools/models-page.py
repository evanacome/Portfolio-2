"""Makes physical-models.html, the page of model photographs. Add or move a
picture in MODELS below, then run it from the site folder:
  python3 tools/models-page.py
Each inner list is one row; pictures in a row share one height."""
import html, pathlib, struct

root = pathlib.Path(__file__).resolve().parent.parent
V, S, M = "pages/scroll/velare/model-", "pages/scroll/sana-nova/model-", "pages/models/"
MODELS = [
    ("velare", "Velare", "velare.html", "With Danielle Heckler, Spring 2025", [
        [(M+"velare-corner-detail", "Fins gathering into thin strands at the ground")],
        [(M+"velare-crown-detail", "Fins fanning open at the top floors"), (M+"velare-balcony-detail", "A deep balcony behind the fins"), (M+"velare-up-detail", "Looking up the face of the tower"), (V+"lit", "The whole model with warm light in the lower floors")]]),
    ("paramorphic", "Paramorphic", "paramorphic.html", "With Kimberly Truong, Carly Ly-Hang and Ali Chaaraoui, Fall 2025", [
        [(M+"paramorphic-net-detail", "A net of blue string between fanning timbers")],
        [(M+"paramorphic-strings-detail", "Strings stretched across the timber frames, with the exhibit’s three steps"), (M+"paramorphic-platform-detail", "Blue painted edges on the leaning posts and platform"), (M+"paramorphic-seat-detail", "A seat made of bent, slotted boards")],
        [(M+"paramorphic-demonstration", "Curved wood tracks and blue trays on two posts"), (M+"paramorphic-exhibit", "The whole exhibit"), (M+"paramorphic-shade", "Leaning timbers with a canopy of string and white shades")]]),
    ("sana-nova", "Sana Nova", "sana-nova.html", "With Carly Ly-Hang and Alex Montgomery", [
        [(M+"sana-nova-plan", "The model from above, with curved cuts in the wood roof and the garden inside the bend")],
        [(M+"sana-nova-glass-detail", "The curved glass wall over the drop-off"), (M+"sana-nova-screen-detail", "The wood screen wrapping the end of a wing")],
        [(M+"sana-nova-garden-detail", "The garden running beneath the raised floors"), (M+"sana-nova-courtyard-detail", "The courtyard inside the bend")],
        [(M+"sana-nova-greenhouse-detail", "The glass greenhouse roof"), (M+"sana-nova-axon", "The whole model, two wood wings above the public garden")]]),
    ("catasta", "Catasta", "catasta.html", "Team of four", [
        [(M+"catasta-stairs-detail", "Stairs folding down between the terraces"), (M+"catasta-terrace-detail", "Two small figures on a shared terrace below angled windows")],
        [(M+"catasta-windows-detail", "Angled window boxes on the upper wing"), (M+"catasta-galleries", "Open walkways and a stair along the back wing"), (M+"catasta-whole", "The whole model on its cardboard base")]]),
    ("water-cherry", "Water Cherry House", "water-cherry.html", "Study of a house by Kengo Kuma, Fall 2025", [
        [(M+"water-cherry-deck", "The whole model from the deck side, with paper screens under the long roof"), (M+"water-cherry-deck-end", "Looking down the deck, with a small sprig in a pot"), (M+"water-cherry", "The whole section model on its green base")],
        [(M+"water-cherry-detail", "Paper screens and furniture under the long roof"), (M+"water-cherry-bath", "The bathroom, with a tub, shelves and ribbed walls")]]),
    ("cardboard-confessional", "Cardboard Confessional", "", "With Jack, Andrew, Lysander and Winni, Fall 2023", [
        [(M+"cardboard-confessional-booth-inside", "Inside the booth, with daylight coming in along the folded roof"), (M+"cardboard-confessional-booth-side", "The finished booth, with its narrow opening on the side")],
        [(M+"cardboard-confessional-booth-open", "The folded panels reaching past the roof"), (M+"cardboard-confessional-booth-front", "The booth from the front"), (M+"cardboard-confessional-booth-back", "The back, with a slit between the folds")],
        [(M+"cardboard-confessional-front-detail", "The small study model, with panels folding over the entrance"), (M+"cardboard-confessional-side", "The study model from the side"), (M+"cardboard-confessional-close", "Folded cardboard panels at the edge")]]),
    ("handbox", "Handbox", "", "First-year studio, Fall 2022", [
        [(M+"handbox-frame-detail", "White fabric stretched over the wood frame"), (M+"handbox-side", "The frame from the side, with fabric panels and thin cords")]]),
]

def size(path):
    b = path.read_bytes()[:40]
    if b[12:16] == b"VP8 ": w, h = struct.unpack("<HH", b[26:30]); return w & 16383, h & 16383
    if b[12:16] == b"VP8X": return 1 + int.from_bytes(b[24:27], "little"), 1 + int.from_bytes(b[27:30], "little")
    raise ValueError(path)

def picture(src, alt, row, first):
    w, h = size(root / f"{src}.webp")
    small = next(f"{src}-{n}.webp" for n in (900, 1000) if (root / f"{src}-{n}.webp").exists())
    share = w / h / row
    load = 'fetchpriority="high"' if first else 'loading="lazy"'
    return (f'<a href="{src}.webp" style="--r:{w/h:.4f}"><img src="{small}" srcset="{small} {size(root/small)[0]}w, {src}.webp {w}w" '
            f'sizes="(max-width:760px) {max(48, round(share*100))}vw, min({round(share*72)}vw,{round(w/h*62)}vh)" width="{w}" height="{h}" alt="{html.escape(alt)}" {load} decoding="async"></a>')

out, first = [], True
for slug, name, link, credit, rows in MODELS:
    title = f'<a href="{link}">{name}</a>' if link else name
    out.append(f'    <section id="{slug}" aria-labelledby="{slug}-name">\n      <h2 id="{slug}-name">{title}</h2>\n      <p>{credit}</p>')
    for row in rows:
        total = sum((lambda s: s[0] / s[1])(size(root / f"{src}.webp")) for src, _ in row)
        out.append(f'      <div class="row" data-count="{len(row)}" style="--sum:{total:.4f}">')
        for src, alt in row:
            out.append("        " + picture(src, alt, total, first)); first = False
        out.append("      </div>")
    out.append("    </section>")
page = (root / "tools/physical-models.template.html").read_text()
(root / "physical-models.html").write_text(page.replace("<!-- models -->", "\n".join(out).strip()))
print("made physical-models.html,", sum(len(r) for m in MODELS for r in m[4]), "pictures")
