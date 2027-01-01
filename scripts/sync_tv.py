"""Take the game's script out of www/index.html for the Apple TV app. Cards and rules stay shared."""
import pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
js = re.findall(r"<script>(.*?)</script>", (R / "www/index.html").read_text(encoding="utf-8"), re.S)[-1]
assert js.count("const MUS={") == 1
js = js.replace("const MUS={", "globalThis.__tvScope=c=>eval(c);const MUS={")
(R / "tv/Engine/game.js").write_text(js, encoding="utf-8")
print("tv/Engine/game.js", len(js))
