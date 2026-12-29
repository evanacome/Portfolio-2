"""Makes wheel-about.html, the About and CV page for the wheel draft.
The words come straight from index.html, so there is one place to edit them.
Run from the repository root: python3 tools/wheel-about.py"""
import re
from pathlib import Path

home = Path("index.html").read_text(encoding="utf-8")
start = home.index('<section id="about"')
end = home.index("</main>", start)
sections = home[start:end].rstrip()
styles = [tag for tag in re.findall(r'  <link rel="stylesheet" href="[^"]+">\n', home)
          if re.search(r'"(portfolio|navigation|refresh|landing|tidy|sections|mobile|light)\.css', tag)]
page = f'''<!doctype html>
<html lang="en">
<head>
  <!-- Made by tools/wheel-about.py. Edit index.html, then run it again. -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>About and CV | Evan Acome</title>
  <meta name="robots" content="noindex">
  <link rel="preload" href="assets/fonts/inter-4.woff2" as="font" type="font/woff2" crossorigin>
{"".join(styles)}  <link rel="stylesheet" href="wheel-about.css">
</head>
<body class="wheel-about">
  <header class="wheel-bar">
    <a class="wheel-name" href="wheel.html"><strong>Evan Acome</strong><span>Architecture &amp; Computation</span></a>
    <button id="menu" type="button" aria-expanded="false" aria-controls="tabs">Menu</button>
    <nav id="tabs" aria-label="Main">
      <a href="wheel.html">Projects</a>
      <a href="wheel.html#computation">Computation</a>
      <a href="physical-models.html">Models</a>
      <a href="studies.html">Studies</a>
      <a href="wheel-about.html" aria-current="page">About &amp; CV</a>
      <a href="project.html?work=all">Full Portfolio</a>
    </nav>
  </header>
  <main>
    {sections}
  </main>
  <script>
  {{
    const menu = document.getElementById("menu"), tabs = document.getElementById("tabs");
    const unfold = on => {{ tabs.classList.toggle("shown", on); menu.setAttribute("aria-expanded", String(on)); }};
    menu.onclick = () => unfold(!tabs.classList.contains("shown"));
    document.addEventListener("click", event => {{ if (!event.target.closest(".wheel-bar")) unfold(false); }});
  }}
  </script>
</body>
</html>
'''
Path("wheel-about.html").write_text(page, encoding="utf-8")
