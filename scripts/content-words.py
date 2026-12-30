#!/usr/bin/env python3
"""
The clear names and short statements of 29 Dec 2026 (docs/content/SESSION-BRIEF-WORDS.md).

  content-words.py lanes                       every lane: its chapters and how many problems
  content-words.py next <lane> [n]             the lane's next n problems not done yet (default 15), to read
  content-words.py show <slug>                 one problem
  content-words.py apply <answers.txt>         check the answers and write those that pass
  content-words.py status <lane>               how many are done, and the lane's problems with a warning

Answers, any number in a file:

  === <slug>
  title: <English title>
  title_hg: <Hinglish title>
  drop: <a `token` or number of the old statement left out on purpose, comma between; usually no such line>
  --- en
  <statement>
  --- hg
  <statement>

`--- en` and `--- hg` may both say just `same`: the title changes, the statement stays. Only the title, the statement (the
stem of an SQL problem), their Hinglish and the version are written; every other byte of the item stays as it is.
"""
import glob, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LAUNCH = os.path.join(ROOT, "content/launch")
BASE = os.environ.get("WORDS_BASE", "d42618bab50e843871c25664bda25fc1e3160ecf")  # what is live: every item's version there (WORDS_BASE: another commit, for a course newer than that)
PER_LANE = 210
# Where the title must not give the method away: mixed practice, mocks, contests, company rounds, checkpoints.
HIDE = re.compile(r"mixed|mock|ladder|round|contest|checkpoint|revision|company|race|olympiad|dohraao|upsolving")


def stage_key(s):
    m = re.fullmatch(r"([A-Z]+?)(\d*)", s)
    # Machine learning and the web first: their names and statements need it most.
    first = {"M": 0, "W": 1, "SQL": 2}.get(m[1], 3)
    return (first, m[1], int(m[2] or 0))


def files():
    out = {}
    for s in sorted(os.listdir(LAUNCH), key=stage_key):
        for f in sorted(glob.glob(f"{LAUNCH}/{s}/**/problems/*/item.json", recursive=True)):
            out[os.path.basename(os.path.dirname(f))] = f
    return out


def lanes(all_files):
    """Whole chapters in order, some PER_LANE problems to a lane, no lane across two families."""
    chapters = {}
    for slug, f in all_files.items():
        chapters.setdefault(os.path.dirname(os.path.dirname(os.path.dirname(f))), []).append(slug)
    out, now, family = [], [], None
    for ch, slugs in chapters.items():
        stage = os.path.relpath(ch, LAUNCH).split(os.sep)[0]
        fam = stage_key(stage)[:2]
        if now and (fam[0] != family or sum(len(s) for _, s in now) + len(slugs) > PER_LANE + 25):
            out.append(now)
            now = []
        family = fam[0]
        now.append((ch, slugs))
    if now:
        out.append(now)
    # What is left over of a family goes with the lane before it.
    for i in range(len(out) - 1, 0, -1):
        fam = lambda lane: stage_key(os.path.relpath(lane[0][0], LAUNCH).split(os.sep)[0])[0]
        if sum(len(s) for _, s in out[i]) < 60 and fam(out[i]) == fam(out[i - 1]):
            out[i - 1] += out.pop(i)
    return {f"N{i + 1:02d}": lane for i, lane in enumerate(out)}


SPACE = re.compile(r"[ \t\r\n]*")


def span(raw, path):
    """Where the value at `path` (keys of objects) stands in a JSON text: its first and last place."""
    decoder = json.JSONDecoder()
    at = SPACE.match(raw).end()
    for key in path:
        at = SPACE.match(raw, at + 1).end()
        while True:
            name, at = decoder.raw_decode(raw, at)
            at = SPACE.match(raw, SPACE.match(raw, at).end() + 1).end()
            if name == key:
                break
            at = SPACE.match(raw, decoder.raw_decode(raw, at)[1]).end()
            if raw[at] != ",":
                raise KeyError(key)
            at = SPACE.match(raw, at + 1).end()
    return at, decoder.raw_decode(raw, at)[1]


class Item:
    def __init__(self, f):
        self.f, self.dir = f, os.path.dirname(f)
        self.raw = open(f, encoding="utf-8").read()
        self.j = json.loads(self.raw)
        self.field = "stem" if "stem" in self.j else "statement"
        self.hg = self.j.get("translations", {}).get("hi-Latn", {})
        self.chapter = os.path.basename(os.path.dirname(os.path.dirname(self.dir)))

    def text(self, holder):
        v = holder.get(self.field, "")
        return open(os.path.join(self.dir, v["$file"]), encoding="utf-8").read().strip() if isinstance(v, dict) else v

    def put(self, path, value):
        """Writes one value of the item, every other byte as it was."""
        start, end = span(self.raw, path)
        self.raw = self.raw[:start] + json.dumps(value, ensure_ascii=not re.search(r"[^\x00-\x7f]", self.raw)) + self.raw[end:]

    def set(self, title, title_hg, en, hg, base):
        self.put(["title"], title)
        self.put(["translations", "hi-Latn", "title"], title_hg)
        for holder, at, text in ((self.j, [], en), (self.hg, ["translations", "hi-Latn"], hg)):
            if text is None:
                continue
            v = holder[self.field]
            if isinstance(v, dict):
                p = os.path.join(self.dir, v["$file"])
                open(p, "w", encoding="utf-8").write(text + "\n")
            else:
                self.put([*at, self.field], text)
        self.put(["version"], base["version"] + 1)
        json.loads(self.raw)
        open(self.f, "w", encoding="utf-8").write(self.raw)


def old_file(path):
    r = subprocess.run(["git", "show", f"{BASE}:{os.path.relpath(path, ROOT)}"], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    return r.stdout if r.returncode == 0 else None


def base_of(it):
    """The live item: its version, titles and statements."""
    j = json.loads(old_file(it.f))
    hg = j.get("translations", {}).get("hi-Latn", {})
    text = lambda h: (lambda v: old_file(os.path.join(it.dir, v["$file"])).strip() if isinstance(v, dict) else v)(h.get(it.field, ""))
    return {"version": j["version"], "title": j["title"], "title_hg": hg.get("title", ""), "en": text(j), "hg": text(hg)}


CODE = re.compile(r"`([^`\n]+)`")
NUMBER = re.compile(r"(?<![\w.])\d[\d,]*(?:\.\d+)?")
words = lambda s: len(re.sub(r"```.*?```", "", s, flags=re.S).split())
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()
SPOKEN = re.compile(r"\b(hai|hain|ka|ki|ke|ko|me|se|jo|aur|ek|karo|do|tak|likho|lautao|banao|nahi)\b")


def limit(it):
    return {"easy": 120, "medium": 160, "hard": 200}.get(it.j.get("difficulty"), 160) + (60 if it.chapter.startswith(("web-", "ml-", "fde-", "lld-", "hld-")) else 0)


def check(it, base, a, titles):
    bad, warn = [], []
    t, th = a["title"], a["title_hg"]
    for name, s in (("title", t), ("title_hg", th)):
        if not 4 <= len(s) <= 64:
            bad.append(f"{name} has {len(s)} characters (4 to 64)")
        if s.endswith((".", "!", "?")) or "`" in s:
            bad.append(f"{name}: no full stop, question mark or code marks")
    if len(t.split()) > 9:
        bad.append("title: nine words at most")
    other = titles.get(norm(t))
    if other and other != it.j["slug"]:
        bad.append(f"title is taken by {other}")
    if HIDE.search(it.chapter):
        warn.append("mixed practice: the title must not name the method")
    if a["en"] is None:
        return bad, warn
    dropped = {d.strip().strip("`") for d in a.get("drop", "").split(",") if d.strip()}
    extra = json.dumps([it.j.get(k) for k in ("input_format", "output_format", "constraints", "starters", "statement_rules")], ensure_ascii=False)
    for lang in ("en", "hg"):
        old, new = base[lang], a[lang]
        lost = [c for c in dict.fromkeys(CODE.findall(old)) if c not in new and c not in dropped]
        if lost:
            bad.append(f"{lang}: left out {', '.join('`' + c + '`' for c in lost[:8])} (keep, or name in drop:)")
        fresh = [c for c in dict.fromkeys(CODE.findall(new)) if c not in old and c not in base['en'] and c not in extra]
        if fresh:
            warn.append(f"{lang}: new code words {', '.join('`' + c + '`' for c in fresh[:6])}: sure they are right?")
        on, nn = set(NUMBER.findall(old)), set(NUMBER.findall(new))
        gone = sorted(n for n in on - nn if n not in dropped)
        if gone:
            bad.append(f"{lang}: numbers left out: {', '.join(gone[:10])} (keep, or name in drop:)")
        if nn - on - set(NUMBER.findall(extra)) - set(NUMBER.findall(base["en"])):
            warn.append(f"{lang}: numbers the old statement does not have: {', '.join(sorted(nn - on)[:8])}")
        for what, rx in (("tables", r"^\|.*\|\s*$"), ("code blocks", r"^```"), ("pictures", r"\[\[(?:img|visual):"), ("formulas", r"\$\$")):
            x, y = len(re.findall(rx, old, re.M)), len(re.findall(rx, new, re.M))
            if y < x and what != "formulas":
                bad.append(f"{lang}: fewer lines of {what} than before ({x} to {y})")
        if words(new) > max(limit(it), 0) and words(new) >= words(old):
            bad.append(f"{lang}: {words(new)} words, the limit here is {limit(it)}")
        elif words(new) > limit(it):
            warn.append(f"{lang}: {words(new)} words, over {limit(it)}")
    if not SPOKEN.search(a["hg"].lower()):
        bad.append("hg does not read as Hinglish")
    if len(SPOKEN.findall(a["en"].lower())) > 6 and " hai" in a["en"]:
        bad.append("en reads as Hinglish")
    if set(CODE.findall(a["en"])) != set(CODE.findall(a["hg"])):
        warn.append("en and hg do not name the same code words")
    return bad, warn


def view(it):
    j = it.j
    b = base_of(it)
    print(f"=== {j['slug']}   [{j.get('difficulty')}, {it.chapter}]" + ("   TITLE: DO NOT NAME THE METHOD" if HIDE.search(it.chapter) else ""))
    print("title:", b["title"], " | title_hg:", b["title_hg"])
    tags = j.get("tags", {})
    print("tags:", ", ".join(tags.get("topics", [])), "| method:", ", ".join(tags.get("patterns", [])))
    print("--- en\n" + b["en"])
    print("--- hg\n" + b["hg"])
    for k in ("input_format", "output_format"):
        if isinstance(j.get(k), str):
            print(f"({k}: {j[k][:300]})")
    plan = j.get("test_plan") or []
    first = plan[0]["tests"][0] if plan and plan[0].get("tests") else None
    if first and len(first.get("input", "")) < 200:
        print("(sample:", json.dumps({k: first.get(k) for k in ("input", "expected", "explanation")}, ensure_ascii=False)[:500] + ")")
    checks = [c["title"]["en"] for c in j.get("checks", []) if not c.get("hidden") and isinstance(c.get("title"), dict)]
    if checks:
        print("(shown checks:", "; ".join(checks)[:400] + ")")
    print()


def is_done(it):
    return it.j["version"] > json.loads(old_file(it.f))["version"]


def parse(path):
    out = []
    for block in re.split(r"^=== ", open(path, encoding="utf-8").read(), flags=re.M)[1:]:
        head, _, rest = block.partition("--- en\n")
        en, _, hg = rest.partition("--- hg\n")
        lines = head.strip().splitlines()
        a = {"slug": lines[0].split()[0]}
        for line in lines[1:]:
            k, _, v = line.partition(":")
            a[k.strip()] = v.strip()
        a["en"], a["hg"] = en.strip(), hg.strip()
        if a["en"] == "same" and a["hg"] == "same":
            a["en"] = a["hg"] = None
        out.append(a)
    return out


def main():
    cmd, args = (sys.argv[1] if len(sys.argv) > 1 else ""), sys.argv[2:]
    if cmd not in ("lanes", "next", "show", "apply", "status"):
        raise SystemExit(__doc__)
    all_files = files()
    if cmd == "lanes":
        for name, lane in lanes(all_files).items():
            stages = {}
            for ch, slugs in lane:
                p = os.path.relpath(ch, LAUNCH).split(os.sep)
                stages.setdefault(p[0], []).append(f"{p[-1]} {len(slugs)}")
            print(name, sum(len(s) for _, s in lane), "; ".join(f"{s}: {', '.join(c)}" for s, c in stages.items()))
        return
    if cmd == "show":
        return view(Item(all_files[args[0]]))
    if cmd in ("next", "status"):
        slugs = [s for _, chapter in lanes(all_files)[args[0]] for s in chapter]
        items = [Item(all_files[s]) for s in slugs]
        left = [i for i in items if not is_done(i)]
        print(f"{args[0]}: {len(items) - len(left)} of {len(items)} done\n")
        if cmd == "next":
            for i in left[: int(args[1]) if len(args) > 1 else 15]:
                view(i)
        return
    titles = {}
    for slug, f in all_files.items():
        titles[norm(json.load(open(f, encoding="utf-8"))["title"])] = slug
    wrote = failed = 0
    for a in parse(args[0]):
        if a["slug"] not in all_files:
            print("FAIL", a["slug"], ": no such problem"); failed += 1; continue
        it = Item(all_files[a["slug"]])
        base = base_of(it)
        missing = [k for k in ("title", "title_hg") if not a.get(k)] + [k for k in ("en", "hg") if a[k] == ""]
        bad, warn = ([f"no {', '.join(missing)}"], []) if missing else check(it, base, a, titles)
        for w in warn:
            print("warn", a["slug"], ":", w)
        if bad:
            failed += 1
            for b in bad:
                print("FAIL", a["slug"], ":", b)
            continue
        titles.pop(norm(it.j["title"]), None)
        titles[norm(a["title"])] = a["slug"]
        it.set(a["title"], a["title_hg"], a["en"], a["hg"], base)
        wrote += 1
    print(f"\n{wrote} written, {failed} not")
    sys.exit(1 if failed else 0)


main()
