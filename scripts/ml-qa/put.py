"""from put import load, save, scene  (run with PYTHONPATH=scripts/ml-qa)  -- item.json keeps its form: indent 2, the scene's data on one line."""
import json, os, re
def load(d): return json.load(open(d.removesuffix("/item.json") + "/item.json", encoding="utf-8"))
def dump(it):
    it = json.loads(json.dumps(it)); held = []
    for v in it.get("visuals", []):
        if v.get("kind") == "scene": held.append(v["data"]); v["data"] = "@@SCENE%d@@" % (len(held) - 1)
    s = json.dumps(it, ensure_ascii=False, indent=2)
    s = re.sub(r'(": |^ +)(\d(?:\.\d+)?)e-0([56])(?=,?$)', lambda m: m[1] + ("%.12f" % float(m[2] + "e-0" + m[3])).rstrip("0"), s, flags=re.M)
    s = re.sub(r'(": )(\d)e-0([789])(?=,?$)', r'\1\2e-\3', s, flags=re.M)
    for i, h in enumerate(held): s = s.replace('"@@SCENE%d@@"' % i, json.dumps(h, ensure_ascii=False, separators=(",", ":")))
    return s + "\n"
def save(d, it):
    p = d.removesuffix("/item.json") + "/item.json"
    open(p, "w", encoding="utf-8").write(dump(it))
def scene(it): return next(v["data"] for v in it["visuals"] if v["kind"] == "scene")
