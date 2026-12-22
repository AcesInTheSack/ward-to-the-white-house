"""Pull TestFlight feedback for this app from the App Store Connect API.

Writes feedback/feedback.json and downloads screenshots into feedback/.
Tester email addresses are left out so they never land in public logs.
"""
import json, os, pathlib, time, urllib.request, urllib.parse
import jwt  # pyjwt

KEY_ID = os.environ["ASC_KEY_ID"]
ISSUER = os.environ["ASC_ISSUER_ID"]
KEY = os.environ["ASC_KEY"]
BUNDLE = "com.orcritters.wardtothewhitehouse"
OUT = pathlib.Path("feedback"); OUT.mkdir(exist_ok=True)

def token():
    now = int(time.time())
    return jwt.encode({"iss": ISSUER, "iat": now, "exp": now + 900, "aud": "appstoreconnect-v1"},
                      KEY, algorithm="ES256", headers={"kid": KEY_ID, "typ": "JWT"})

def get(url):
    req = urllib.request.Request(url, headers={"Authorization": "Bearer " + token()})
    with urllib.request.urlopen(req) as r:
        return json.load(r)

base = "https://api.appstoreconnect.apple.com/v1"
app = get(f"{base}/apps?filter[bundleId]={urllib.parse.quote(BUNDLE)}")["data"][0]["id"]
items = []
for kind in ("betaFeedbackScreenshotSubmissions", "betaFeedbackCrashSubmissions"):
    url = f"{base}/apps/{app}/{kind}?limit=200"
    while url:
        try:
            page = get(url)
        except urllib.error.HTTPError as e:
            print(kind, "not available:", e.code); break
        for d in page["data"]:
            a = d["attributes"]
            item = {"type": "screenshot" if "Screenshot" in kind else "crash", "id": d["id"],
                    "date": a.get("createdDate"), "comment": a.get("comment"),
                    "device": a.get("deviceModel"), "os": a.get("osVersion"),
                    "build": None, "screenshots": []}
            for i, s in enumerate(a.get("screenshots") or []):
                name = f"{d['id']}_{i}.png"
                try:
                    urllib.request.urlretrieve(s["url"], OUT / name)
                    item["screenshots"].append(name)
                except Exception as e:
                    print("screenshot download failed", e)
            items.append(item)
        url = page.get("links", {}).get("next")
items.sort(key=lambda x: x["date"] or "")
(OUT / "feedback.json").write_text(json.dumps(items, indent=1))
print(f"{len(items)} feedback items")
for it in items:
    print("-", it["date"], it["type"], it["device"], "|", (it["comment"] or "").replace("\n", " ")[:300])
