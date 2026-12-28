#!/usr/bin/env python3
"""Takes English words out of the backticks of a problem's constraints, so that the Hinglish can say them in Hinglish.

  python3 scripts/ml-qa/constraint_words.py <folder>...          lists the lines it would change, and those it cannot
  python3 scripts/ml-qa/constraint_words.py --write <folder>...  changes item.json (constraints, English and Hinglish)

`the sum of n over all cases ≤ 60000` inside one pair of backticks is code, which is never translated: a learner reading
Hinglish sees English. Only lines whose Hinglish is still the English line are touched; a phrase it does not know is left.
"""
import json
import pathlib
import re
import sys

N = r"[\d.,]+(?:e\d+|\^\d+| · 10\^\d+)?"
# What may stand after a bound, behind a comma or "and": (pattern, English, Hinglish).
TAILS = [
    (r"at most (\d+) decimals?", r"at most \1 decimal{s}", r"zyada se zyada \1 decimal{s}"),
    (r"in steps of ([\d.]+)", r"in steps of `\1`", r"`\1` ke steps mein"),
    (r"a multiple of ([\d.]+)", r"a multiple of `\1`", r"`\1` ka multiple"),
    (r"whole numbers?", "whole numbers", "poore numbers"),
    (r"a whole number", "a whole number", "poora number"),
    (r"all different in a case", "all different in a case", "ek case mein sab alag"),
    (r"at least one is not 0", "at least one is not `0`", "kam se kam ek `0` nahi"),
    (rf"at least one above ({N})", r"at least one above `\1`", r"kam se kam ek `\1` se bada"),
    (rf"the sum of (.+?) over all (cases|tables|runs) ≤ ({N})", r"and the sum of `\1` over all \2 is at most `\3`", r"aur saare \2 mein `\1` ka sum zyada se zyada `\3`"),
]


def fill(m, text):
    many = m.re.groups > 0 and m.group(1) != "1"
    return m.expand(text).replace("{s}", "s" if many else "")


def turn(line):
    """The line in English and in Hinglish, or None when a phrase in it is not known."""
    m = re.fullmatch(rf"- `the sum of (.+?) over all (cases|tables|runs) ≤ ({N})`", line)
    if m and not re.search(r"[A-Za-z]{2,} [A-Za-z]{2,}|\band\b", m[1]):
        return (m.expand(r"- the sum of `\1` over all \2 is at most `\3`"), m.expand(r"- saare \2 mein `\1` ka sum zyada se zyada `\3` hai"))
    m = re.fullmatch(r"- `(.+)`", line)
    if not m:
        return None
    parts = re.split(r", and |, ", m[1])
    # The bound itself runs up to the first part that is a known tail: names in it may hold commas (`0 ≤ x, y ≤ 5`).
    cut = next((i for i, p in enumerate(parts) if any(re.fullmatch(t[0], p) for t in TAILS)), None)
    if not cut:
        return None
    bound = ", ".join(parts[:cut])
    # A bound is names and numbers around ≤ or <: a sentence in it is not ours to cut.
    if not re.search(r"[≤<≥]", bound) or re.search(r"\b(?:the|and|every|each|all|at|is|of|or|in|a)\b", re.sub(r"\ba\b(?= [≤<≥])|(?<=[≤<≥] )a\b", "", bound)):
        return None
    en, hg = [f"- `{bound}`"], [f"- `{bound}`"]
    for p in parts[cut:]:
        for pattern, e, h in TAILS:
            t = re.fullmatch(pattern, p)
            if t:
                en.append(fill(t, e))
                hg.append(fill(t, h))
                break
        else:
            return None
    return ", ".join(en), ", ".join(hg)


def main():
    args = sys.argv[1:]
    write = "--write" in args
    changed = left = 0
    for folder in (a for a in args if a != "--write"):
        for path in sorted(pathlib.Path(folder).rglob("item.json")):
            text = path.read_text()
            item = json.loads(text)
            tr = item.get("translations", {}).get("hi-Latn", {})
            en, hg = item.get("constraints", "").split("\n"), tr.get("constraints", "").split("\n")
            if len(en) != len(hg):
                continue
            new_en, new_hg = list(en), list(hg)
            for i, (a, b) in enumerate(zip(en, hg)):
                if a != b or not any(len(re.findall(r"[A-Za-z]{3,}", c)) >= 2 and re.search(r"[a-z]{2,} [a-z]{2,}|, | and ", c) for c in re.findall(r"`([^`]*)`", a)):
                    continue
                t = turn(a)
                if t is None:
                    left += 1
                    if not write:
                        print("LEFT", item["slug"], a)
                else:
                    new_en[i], new_hg[i] = t
                    if not write:
                        print("  ", a, "=>", t[0], "|", t[1])
            if new_en == en:
                continue
            changed += 1
            if write:
                old = json.dumps(item["constraints"], ensure_ascii=False)
                old_hg = json.dumps(tr["constraints"], ensure_ascii=False)
                head, sep, rest = text.partition('"translations"')
                assert head.count(old) == 1 and rest.count(old_hg) == 1, item["slug"]
                text = head.replace(old, json.dumps("\n".join(new_en), ensure_ascii=False)) + sep + rest.replace(old_hg, json.dumps("\n".join(new_hg), ensure_ascii=False))
                json.loads(text)
                path.write_text(text)
    print(f"{changed} items {'changed' if write else 'to change'}, {left} lines left")


main()
