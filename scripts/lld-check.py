"""One part of the LLD items through the validator (.github/workflows/lld-check.yml): a line `R <hash> <result>` an item. Taken away before the merge."""
import glob, hashlib, os, re, subprocess, sys

part, parts = int(sys.argv[1]), int(sys.argv[2])


def key(d):
    h = hashlib.sha1()
    for p, _, fs in sorted(os.walk(d)):
        for f in sorted(fs):
            q = os.path.join(p, f)
            h.update(q[len(d):].encode())
            h.update(open(q, "rb").read())
    return h.hexdigest()[:16]


items = sorted(os.path.dirname(f) for f in glob.glob("content/launch/D*/*/problems/*/item.json"))[part::parts]
out = subprocess.run(["node", "scripts/content-validate.mjs", "--unsafe-local", *[d + "/item.json" for d in items]], capture_output=True, text=True).stdout
at = {os.path.basename(d): key(d) for d in items}
now = None
for line in out.split("\n"):
    m = re.match(r"(PASS|FAIL) \S+ (\S+)", line)
    if m:
        now = at.get(m.group(2))
    if now and line.strip() and not re.match(r"\d+/\d+ items|  checked", line):
        print("R", now, line)
print(out.strip().split("\n")[-1])
