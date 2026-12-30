"""Makes assets/fonts/noto-sans-hk.woff2, the Chinese letters used in lang/zh-HK.js.
Run it after adding Chinese words, or new characters show in the visitor's own font.
Needs: pip install fonttools brotli, and NotoSansHK[wght].ttf from
https://github.com/google/fonts/tree/main/ofl/notosanshk
python3 tools/lang-font.py path/to/NotoSansHK.ttf"""
import pathlib, re, subprocess, sys

root = pathlib.Path(__file__).resolve().parent.parent
text = (root / "lang/zh-HK.js").read_text() + "中文"
letters = "".join(sorted(set(re.findall(r"[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]", text))))
subprocess.run([sys.executable, "-m", "fontTools.subset", sys.argv[1], "--text=" + letters, "--flavor=woff2",
                "--layout-features=*", f"--output-file={root / 'assets/fonts/noto-sans-hk.woff2'}"], check=True)
print("made the font with", len(letters), "characters")
