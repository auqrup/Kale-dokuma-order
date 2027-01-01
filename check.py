#!/usr/bin/env python3
"""
Kale Dokuma – pre-upload checks.  Usage:  python3 check.py   (run in the folder with the 3 HTML files + shared.js)
Needs Python 3 and Node.js (only for the syntax check).  Exit code 0 = everything OK.

What it checks (these are the mistakes that already happened or would be most harmful):
  1. JavaScript syntax of the inline <script> of every page AND of shared.js (node --check)
  2. no duplicate element ids in the HTML
  3. every element id used by the JS ($("id") / getElementById) exists in the HTML
  4. SHARED CONSTANTS (since 2026-11-10 they live ONLY in shared.js: FIXED_COLORS, BRANCHES, WIDTHS, WARPS, DAILY):
       - shared.js is well formed (28 fixed colours, valid hex, no "0" in the list, all constants present)
       - every page loads <script src="shared.js?v=N"> BEFORE its own script and N == SHARED_VERSION in shared.js
       - no page keeps a private copy of those constants (a copy would silently drift)
       - every page builds its COLORS from FIXED_COLORS (never from literal hex codes)
  6. DATA OWNERSHIP rule (each page writes only its own Firebase paths):
       index.html   writes only kale_dokuma_live_v2, kale_colors_v2, kale_events_v1 (+ order line assignment 'asg' via bindLine only)
       siparis.html writes only kale_siparis_v1 (orders + customer_notes + customer_prices) and kale_customers_pool_v2 (customer list)
       fabrika.html writes nothing
       hat.html     writes nothing (machine timeline). The PLAN ENGINE (planCompute …) lives ONLY in shared.js.
This is a static text check, not a replacement for testing the pages on a phone.
"""
import re, subprocess, sys, tempfile, os

FILES = ["index.html", "siparis.html", "fabrika.html", "hat.html"]
ok_all = True


def report(ok, msg):
    global ok_all
    ok_all = ok_all and ok
    print(("PASS  " if ok else "FAIL  ") + msg)


def read(f):
    with open(f, encoding="utf-8") as fh:
        return fh.read()


pages = {}
for f in FILES:
    if not os.path.exists(f):
        report(False, f"{f} not found in this folder")
        continue
    pages[f] = read(f)


def inline_js(html):
    return "\n".join(re.findall(r"<script>(.*?)</script>", html, re.S))


# 1) syntax
for f, h in pages.items():
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as t:
        t.write(inline_js(h))
        name = t.name
    try:
        r = subprocess.run(["node", "--check", name], capture_output=True, text=True)
        report(r.returncode == 0, f"{f}: JavaScript syntax" + ("" if r.returncode == 0 else "\n" + r.stderr[:600]))
    except FileNotFoundError:
        report(False, "node is not installed (needed for the syntax check)")
        break
    finally:
        os.unlink(name)

# 1b) gorunum.js (card themes, siparis.html only): syntax, loaded by the page, never touches Firebase
if os.path.exists("gorunum.js"):
    g = read("gorunum.js")
    r = subprocess.run(["node", "--check", "gorunum.js"], capture_output=True, text=True)
    report(r.returncode == 0, "gorunum.js: JavaScript syntax" + ("" if r.returncode == 0 else "\n" + r.stderr[:600]))
    report('<script src="gorunum.js?v=' in pages.get("siparis.html", ""), "siparis.html loads gorunum.js")
    report(not re.search(r"firebase|\bdb\b|Ref\b", re.sub(r"/\*.*?\*/", "", g, flags=re.S)), "gorunum.js never touches Firebase")
else:
    report(False, "gorunum.js exists in this folder (upload it together with siparis.html!)")

# 2) + 3) ids
for f, h in pages.items():
    html_part = h.split("<script>")[0]
    ids = re.findall(r'\sid="([^"]+)"', html_part)
    dups = sorted({i for i in ids if ids.count(i) > 1})
    report(not dups, f"{f}: no duplicate ids" + (f"  -> {dups}" if dups else ""))
    js = inline_js(h)
    refs = set(re.findall(r'\$\("([A-Za-z0-9_]+)"\)', js)) | set(re.findall(r'getElementById\("([A-Za-z0-9_]+)"\)', js))
    dynamic = re.compile(r"^(cd|cs|ws|wd)\d*$")   # created at runtime (colour rows)
    missing = sorted(r for r in refs if r not in set(ids) and not dynamic.match(r))
    # ids created by template strings in the JS itself also count
    missing = [m for m in missing if f'id="{m}"' not in js]
    report(not missing, f"{f}: every id used by the JS exists in the HTML" + (f"  -> missing {missing}" if missing else ""))


# 4) shared constants (shared.js)
shared = read("shared.js") if os.path.exists("shared.js") else None
report(shared is not None, "shared.js exists in this folder (upload it together with the pages!)")
if shared is not None:
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as t:
        t.write(shared)
        sname = t.name
    try:
        r = subprocess.run(["node", "--check", sname], capture_output=True, text=True)
        report(r.returncode == 0, "shared.js: JavaScript syntax" + ("" if r.returncode == 0 else "\n" + r.stderr[:600]))
    except FileNotFoundError:
        report(False, "node is not installed (needed for the syntax check)")
    finally:
        os.unlink(sname)
    m = re.search(r"const FIXED_COLORS = Object\.freeze\(\{(.*?)\}\);", shared, re.S)
    fixed = dict(re.findall(r'"([^"]+)":"(#[0-9a-fA-F]{6})"', m.group(1))) if m else {}
    n_decl = len(re.findall(r'"[^"]+"\s*:', m.group(1))) if m else 0
    report(bool(m) and len(fixed) == 28 and n_decl == 28 and "0" not in fixed, f"shared.js: FIXED_COLORS has 28 valid colours, no \"0\" ({len(fixed)} found)")
    missing = [c for c in ("NO_COLOR_HEX", "SHARED_VERSION", "BRANCHES", "WIDTHS", "WARPS", "DAILY") if not re.search(r"const " + c + r"\b", shared)]
    report(not missing, "shared.js defines NO_COLOR_HEX, SHARED_VERSION, BRANCHES, WIDTHS, WARPS, DAILY" + (f"  -> missing {missing}" if missing else ""))
    mv = re.search(r"const SHARED_VERSION = (\d+);", shared)
    ver = mv.group(1) if mv else None
    PRIVATE = re.compile(r"\bconst\s+(FIXED_COLORS|NO_COLOR_HEX|SHARED_VERSION|BRANCHES|WIDTHS|WARPS|DAILY)\b")
    for f, h in pages.items():
        tag = re.search(r'<script src="shared\.js\?v=(\d+)"></script>', h)
        first_inline = h.find("<script>")
        report(bool(tag) and tag.start() < first_inline and tag.group(1) == ver, f"{f}: loads shared.js?v={ver} before its own script" + ("" if tag else "  -> tag missing"))
        priv = sorted(set(PRIVATE.findall(inline_js(h))))
        report(not priv, f"{f}: no private copy of the shared constants" + (f"  -> {priv}" if priv else ""))
        mc = re.search(r"const COLORS = \{(.*?)\};", inline_js(h), re.S)
        okc = bool(mc) and "...FIXED_COLORS" in mc.group(1) and not re.search(r'#[0-9a-fA-F]{6}', mc.group(1).replace("NO_COLOR_HEX", ""))
        report(okc, f"{f}: COLORS is built from FIXED_COLORS (no literal colour codes)")

# 6) ownership
WRITE = re.compile(r"(Ref|ref\([^)]*\)|dbRoot|child\([^)]*\))\??\.(set|update|remove|transaction)\(")


def writes_in(h):
    js = inline_js(h)
    out = []
    for i, line in enumerate(js.split("\n"), 1):
        if WRITE.search(line):
            out.append((i, line.strip()))
    return out


def paths_in(h):
    return set(re.findall(r"kale_[a-z_0-9]+", inline_js(h)))


if "index.html" in pages:
    h = pages["index.html"]
    bad = []
    for i, line in writes_in(h):
        if re.search(r"\bcustRef\b", line):
            bad.append(line[:100])
        if re.search(r"\bordRef\b", line) and "update(up)" not in line:   # only bindLine's asg update is allowed
            bad.append(line[:100])
    # payload keys of multi-path updates
    for m in re.finditer(r"(?:up|payload)\[`(kale_[a-z_0-9]+)/", inline_js(h)):
        if m.group(1) not in ("kale_events_v1", "kale_dokuma_live_v2", "kale_colors_v2"):
            bad.append("payload " + m.group(1))
    for m in re.finditer(r"extra\[`(kale_[a-z_0-9]+)/", inline_js(h)):
        if m.group(1) not in ("kale_dokuma_live_v2",):
            bad.append("payload " + m.group(1))
    report(not bad, "index.html writes only its own paths (never orders / customer list)" + (f"  -> {bad}" if bad else ""))

if "siparis.html" in pages:
    h = pages["siparis.html"]
    bad = [line[:100] for i, line in writes_in(h) if re.search(r"looms|colorsRef|eventsRef|dokuma|colors_v2|events_v1", line)]
    report(not bad, "siparis.html writes only orders, customer notes/prices and the customer list (never machines / colours / events)" + (f"  -> {bad}" if bad else ""))

if "fabrika.html" in pages:
    bad = [line[:100] for i, line in writes_in(pages["fabrika.html"])]
    report(not bad, "fabrika.html is READ-ONLY (no Firebase write calls)" + (f"  -> {bad}" if bad else ""))

print()
for f in ("fabrika.html", "hat.html"):
    if f in pages:
        w = writes_in(pages[f])
        report(not w, f"{f} writes nothing (read-only page)" + (f"  -> {[x[1][:80] for x in w]}" if w else ""))

# plan engine lives ONLY in shared.js (2026-12-06): no page may keep its own copy
if shared is not None:
    report("function planCompute(" in shared, "shared.js defines the plan engine (planCompute)")
    for f, h in pages.items():
        own = re.findall(r"function (planCompute|computePlan|planBq|planAddWorkDays)\(", inline_js(h))
        report(not own, f"{f}: no private copy of the plan engine" + (f"  -> {own}" if own else ""))

print("ALL CHECKS PASSED" if ok_all else "SOME CHECKS FAILED - fix before uploading")
sys.exit(0 if ok_all else 1)

