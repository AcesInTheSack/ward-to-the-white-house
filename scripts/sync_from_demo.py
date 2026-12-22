"""Copy the web demo into www/ for the iOS app.

Usage: python3 scripts/sync_from_demo.py path/to/demo/index.html
Swaps the Google Fonts links for the bundled fonts so the app works offline.
"""
import re, sys, pathlib
src = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
src = re.sub(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\s*', '', src)
src = re.sub(r'<link href="https://fonts\.googleapis\.com/css2[^"]*" rel="stylesheet">', '<link href="fonts.css" rel="stylesheet">', src)
assert "fonts.googleapis" not in src, "Google Fonts link still present"
# Phone app: no pinch zoom, draw under the notch and pad for it ourselves.
src = src.replace('<meta name="viewport" content="width=device-width,initial-scale=1">',
                  '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">')
src = src.replace('</style>', 'body{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}#ffw{top:calc(8px + env(safe-area-inset-top))}body::before{content:\'\';position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top);background:var(--bg);z-index:58;box-shadow:0 2px 8px #0004}.adbw,.ffw{padding-bottom:env(safe-area-inset-bottom)}\n</style>', 1)
pathlib.Path(__file__).resolve().parent.parent.joinpath("www/index.html").write_text(src, encoding="utf-8")
print("www/index.html updated")
