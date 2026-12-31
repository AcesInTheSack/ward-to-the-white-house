"""Fill in the App Store Connect draft for Ward to the White House.

Reads .store-request: "status" only looks, "draft" writes the draft listing,
"submit" adds the review contact and sends version 1.0 to App Review. Logs are public, so contact details are never printed.
"""
import hashlib, json, os, pathlib, time, urllib.error, urllib.request
import jwt

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODE = (ROOT / ".store-request").read_text().split()[0]
BASE = "https://api.appstoreconnect.apple.com"
BUNDLE = "com.orcritters.wardtothewhitehouse"
L = json.loads((ROOT / "store/listing.json").read_text()) if MODE in ("draft", "notes") else {}
fails = []


def token():
    now = int(time.time())
    return jwt.encode({"iss": os.environ["ASC_ISSUER_ID"], "iat": now, "exp": now + 900, "aud": "appstoreconnect-v1"},
                      os.environ["ASC_KEY"], algorithm="ES256", headers={"kid": os.environ["ASC_KEY_ID"], "typ": "JWT"})


def call(method, path, body=None, what=None):
    req = urllib.request.Request(BASE + path, data=None if body is None else json.dumps(body).encode(), method=method,
                                 headers={"Authorization": "Bearer " + token(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req) as r:
            raw = r.read().decode()
            if what:
                print("OK  ", what)
            return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        try:
            errs = json.loads(e.read().decode())["errors"]
            for x in list(errs):
                for more in ((x.get("meta") or {}).get("associatedErrors") or {}).values():
                    errs += more
            msg = " | ".join(x.get("detail") or x.get("title") for x in errs)
        except Exception:
            msg = "unreadable error"
        if what:
            fails.append(what)
            print("FAIL", what, e.code, msg[:2500])
        return {"_status": e.code, "_msg": msg}


def patch(type_, id_, attrs=None, rels=None, what=None):
    d = {"type": type_, "id": id_}
    if attrs:
        d["attributes"] = attrs
    if rels:
        d["relationships"] = rels
    return call("PATCH", f"/v1/{type_}/{id_}", {"data": d}, what)


app = call("GET", "/v1/apps?filter[bundleId]=" + BUNDLE)["data"][0]
A = app["id"]
infos = call("GET", f"/v1/apps/{A}/appInfos")["data"]
info = next((i for i in infos if i["attributes"].get("state") not in ("READY_FOR_DISTRIBUTION", "REPLACED_WITH_NEW_INFO")), infos[0])
infoloc = call("GET", f"/v1/appInfos/{info['id']}/appInfoLocalizations")["data"]
age = call("GET", f"/v1/appInfos/{info['id']}/ageRatingDeclaration")["data"]
vers = call("GET", f"/v1/apps/{A}/appStoreVersions?filter[platform]=IOS")["data"]
ver = vers[0] if vers else None
builds = call("GET", f"/v1/builds?filter[app]={A}&sort=-uploadedDate&limit=3")["data"]


def status():
    global app, info, infoloc
    app = call("GET", "/v1/apps/" + A)["data"]
    info = call("GET", f"/v1/appInfos/{info['id']}")["data"]
    infoloc = call("GET", f"/v1/appInfos/{info['id']}/appInfoLocalizations")["data"]
    print("app", app["attributes"].get("name"), "| rights", app["attributes"].get("contentRightsDeclaration"))
    print("info", {k: v for k, v in info["attributes"].items()})
    for x in infoloc:
        print("infoloc", {k: x["attributes"].get(k) for k in ("locale", "name", "subtitle", "privacyPolicyUrl")})
    print("age", json.dumps(call("GET", f"/v1/appInfos/{info['id']}/ageRatingDeclaration")["data"]["attributes"]))
    if ver:
        print("version", call("GET", f"/v1/appStoreVersions/{ver['id']}")["data"]["attributes"])
        for x in call("GET", f"/v1/appStoreVersions/{ver['id']}/appStoreVersionLocalizations")["data"]:
            a = x["attributes"]
            print("verloc", a.get("locale"), {k: (len(v) if isinstance(v, str) else v) for k, v in a.items()})
            for s in call("GET", f"/v1/appStoreVersionLocalizations/{x['id']}/appScreenshotSets")["data"]:
                shots = call("GET", f"/v1/appScreenshotSets/{s['id']}/appScreenshots")["data"]
                print("shots", s["attributes"]["screenshotDisplayType"], [((q["attributes"].get("assetDeliveryState") or {}).get("state")) for q in shots])
        b = call("GET", f"/v1/appStoreVersions/{ver['id']}/build")
        print("attached build", (b.get("data") or {}).get("attributes", {}).get("version"))
        r = (call("GET", f"/v1/appStoreVersions/{ver['id']}/appStoreReviewDetail").get("data") or {}).get("attributes", {})
        print("review fields set:", {k: bool(v) for k, v in r.items()})
    for x in call("GET", f"/v1/reviewSubmissions?filter[app]={A}&limit=10").get("data", []):
        print("review submissions", x["attributes"].get("state"), x["attributes"].get("submittedDate"))
    for v in call("GET", f"/v1/apps/{A}/appStoreVersions?limit=10").get("data", []):
        print("all versions", v["attributes"]["versionString"], v["attributes"].get("appVersionState"))
    for b in call("GET", f"/v1/builds?filter[app]={A}&sort=-uploadedDate&limit=4&include=betaAppReviewSubmission").get("included", []):
        print("testflight beta review", b["attributes"])
    for b in builds:
        print("build", b["attributes"]["version"], b["attributes"]["processingState"])
    p = call("GET", f"/v1/apps/{A}/appPriceSchedule")
    m = call("GET", f"/v1/appPriceSchedules/{A}/manualPrices?include=appPricePoint,territory")
    print("prices", [(x["type"], x["attributes"].get("customerPrice"), x["id"][:6]) for x in m.get("included", [])], m.get("_msg"))
    v = call("GET", f"/v1/apps/{A}/appAvailabilityV2")
    print("availability", v.get("_msg") or (v.get("data") or {}).get("attributes"))


if MODE == "draft":
    c = lambda t, i: {"data": {"type": t, "id": i}}
    patch("apps", A, {"contentRightsDeclaration": L["contentRights"]}, what="content rights")
    patch("appInfos", info["id"], rels={"primaryCategory": c("appCategories", "GAMES"),
                                        "primarySubcategoryOne": c("appCategories", "GAMES_SIMULATION"),
                                        "primarySubcategoryTwo": c("appCategories", "GAMES_STRATEGY")}, what="category")
    il = next(x for x in infoloc if x["attributes"]["locale"] == "en-US")
    patch("appInfoLocalizations", il["id"], {"name": L["name"], "subtitle": L["subtitle"], "privacyPolicyUrl": L["privacyUrl"]}, what="name, subtitle, privacy link")
    known = set(age["attributes"])
    print("unanswered by us:", sorted(known - set(L["ageRating"])), "unknown to Apple:", sorted(set(L["ageRating"]) - known))
    patch("ageRatingDeclarations", age["id"], {k: v for k, v in L["ageRating"].items() if k in known}, what="age rating answers")
    if not ver:
        ver = call("POST", "/v1/appStoreVersions", {"data": {"type": "appStoreVersions", "attributes": {"platform": "IOS", "versionString": "1.0"}, "relationships": {"app": c("apps", A)}}}, "create version 1.0")["data"]
    V = ver["id"]
    patch("appStoreVersions", V, {"copyright": L["copyright"], "releaseType": "MANUAL"}, what="copyright, manual release")
    vl = next(x for x in call("GET", f"/v1/appStoreVersions/{V}/appStoreVersionLocalizations")["data"] if x["attributes"]["locale"] == "en-US")
    patch("appStoreVersionLocalizations", vl["id"], {k: L[k] for k in ("description", "keywords", "promotionalText", "supportUrl")}, what="description, keywords, support link")
    rd = call("GET", f"/v1/appStoreVersions/{V}/appStoreReviewDetail").get("data")
    ra = {"notes": L["reviewNotes"], "demoAccountRequired": False}
    if rd:
        patch("appStoreReviewDetails", rd["id"], ra, what="review notes")
    else:
        call("POST", "/v1/appStoreReviewDetails", {"data": {"type": "appStoreReviewDetails", "attributes": ra, "relationships": {"appStoreVersion": c("appStoreVersions", V)}}}, "review notes")
    # Screenshots
    sets = {s["attributes"]["screenshotDisplayType"]: s["id"] for s in call("GET", f"/v1/appStoreVersionLocalizations/{vl['id']}/appScreenshotSets")["data"]}
    for kind, pre in (("APP_IPHONE_67", "large"), ("APP_IPHONE_61", "medium")):
        sid = sets.get(kind) or call("POST", "/v1/appScreenshotSets", {"data": {"type": "appScreenshotSets", "attributes": {"screenshotDisplayType": kind}, "relationships": {"appStoreVersionLocalization": c("appStoreVersionLocalizations", vl["id"])}}}, "set " + kind).get("data", {}).get("id")
        if not sid:
            continue
        for old in call("GET", f"/v1/appScreenshotSets/{sid}/appScreenshots")["data"]:
            call("DELETE", f"/v1/appScreenshots/{old['id']}")
        for f in sorted((ROOT / "store/shots").glob(pre + "_*.jpg")):
            raw = f.read_bytes()
            r = call("POST", "/v1/appScreenshots", {"data": {"type": "appScreenshots", "attributes": {"fileName": f.name, "fileSize": len(raw)}, "relationships": {"appScreenshotSet": c("appScreenshotSets", sid)}}})
            if "_status" in r:
                fails.append(f.name); print("FAIL", f.name, r["_msg"][:300]); continue
            for op in r["data"]["attributes"]["uploadOperations"]:
                q = urllib.request.Request(op["url"], data=raw[op["offset"]:op["offset"] + op["length"]], method=op["method"], headers={h["name"]: h["value"] for h in op["requestHeaders"]})
                urllib.request.urlopen(q).read()
            patch("appScreenshots", r["data"]["id"], {"uploaded": True, "sourceFileChecksum": hashlib.md5(raw).hexdigest()}, what=f.name)
    # Free price
    p = call("GET", f"/v1/apps/{A}/appPriceSchedule")
    if not call("GET", f"/v1/appPriceSchedules/{A}/manualPrices").get("data"):
        pts = call("GET", f"/v1/apps/{A}/appPricePoints?filter[territory]=USA&limit=20")["data"]
        free = next(x for x in pts if float(x["attributes"]["customerPrice"]) == 0)
        call("POST", "/v1/appPriceSchedules", {"data": {"type": "appPriceSchedules", "relationships": {"app": c("apps", A), "baseTerritory": c("territories", "USA"), "manualPrices": {"data": [{"type": "appPrices", "id": "${free}"}]}}},
             "included": [{"type": "appPrices", "id": "${free}", "attributes": {"startDate": None}, "relationships": {"appPricePoint": c("appPricePoints", free["id"])}}]}, "price: free")
    if call("GET", f"/v1/apps/{A}/appAvailabilityV2").get("_status"):
        terr = [t["id"] for t in call("GET", "/v1/territories?limit=200")["data"]]
        call("POST", "/v2/appAvailabilities", {"data": {"type": "appAvailabilities", "attributes": {"availableInNewTerritories": False}, "relationships": {"app": c("apps", A), "territoryAvailabilities": {"data": [{"type": "territoryAvailabilities", "id": "${%s}" % t} for t in terr]}}},
             "included": [{"type": "territoryAvailabilities", "id": "${%s}" % t, "attributes": {"available": t == "USA"}, "relationships": {"territory": c("territories", t)}} for t in terr]}, "available in the United States")
    # Newest processed build
    want = L["build"]
    for _ in range(40):
        builds = call("GET", f"/v1/builds?filter[app]={A}&filter[version]={want}")["data"]
        if builds and builds[0]["attributes"]["processingState"] == "VALID":
            call("PATCH", f"/v1/appStoreVersions/{V}/relationships/build", c("builds", builds[0]["id"]), f"attach build {want}")
            break
        time.sleep(30)
    else:
        fails.append("build"); print("FAIL build not ready")
    time.sleep(90)
if MODE == "notes":
    rd = call("GET", f"/v1/appStoreVersions/{ver['id']}/appStoreReviewDetail")["data"]
    patch("appStoreReviewDetails", rd["id"], {"notes": L["reviewNotes"]}, what="review notes")

if MODE == "submit":
    c = lambda t, i: {"data": {"type": t, "id": i}}
    V = ver["id"]
    contact = json.loads(os.environ.get("REVIEW_CONTACT") or "{}")
    rd = call("GET", f"/v1/appStoreVersions/{V}/appStoreReviewDetail")["data"]
    if contact and not rd["attributes"].get("contactPhone"):
        patch("appStoreReviewDetails", rd["id"], contact, what="review contact")
    subs = call("GET", f"/v1/reviewSubmissions?filter[app]={A}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW")["data"]
    sub = subs[0] if subs else call("POST", "/v1/reviewSubmissions", {"data": {"type": "reviewSubmissions", "attributes": {"platform": "IOS"}, "relationships": {"app": c("apps", A)}}}, "open submission").get("data")
    if sub:
        item = call("POST", "/v1/reviewSubmissionItems", {"data": {"type": "reviewSubmissionItems", "relationships": {"reviewSubmission": c("reviewSubmissions", sub["id"]), "appStoreVersion": c("appStoreVersions", V)}}}, "add version 1.0")
        if "_status" not in item:
            patch("reviewSubmissions", sub["id"], {"submitted": True}, what="SUBMIT FOR REVIEW")
    time.sleep(15)
status()
print("FAILED:", fails or "nothing")
