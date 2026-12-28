import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from urllib.parse import unquote_to_bytes

seed, t, size, kind = A[0], A[1], A[2], A[3]
NAMES = ["stall", "item", "Item", "note", "rate", "chai & co", "a=b", "नाम", "", "x+y", "day 2", "5%"]
VALUES = ["toys", "bangles", "", "2+2=4", "a=b=c", "₹50", "मिठाई", "é", "😀 ride", "R&D", "100%", "%41", "%2B", "x y", "Q&A=yes", "0", "a", "~-._*", "%zz", "=", "?", "/"]
PICK = {
    "utf": (["नाम", "item", "₹"], ["₹50", "मिठाई", "é", "😀 ride", "é₹é"]),
    "repeat": (["item"], ["a", "b", "a", "", "0"]),
    "equals": (["a", "a=b"], ["a=b=c", "=", "2+2=4", "x="]),
    "plus": (["x+y", "x y"], ["2+2=4", "x y", "+", "a + b"]),
    "amp": (["r", "R&D"], ["R&D", "Q&A=yes", "&", "a&r=b"]),
}


def pack(text):
    out = []
    for c in text:
        plain = c.isascii() and (c.isalnum() or c in "-._~*?/")
        if c == " " and rng.random() < 0.7:
            out.append("+")
        elif plain and rng.random() < 0.93:
            out.append(c)
        elif c == "=" and rng.random() < 0.6:
            out.append("=")
        else:
            style = "%%%02X" if rng.random() < 0.6 else "%%%02x"
            out.append("".join(style % b for b in c.encode("utf-8")))
    return "".join(out)


def readable(part):
    try:
        text = unquote_to_bytes(part.replace("+", " ")).decode("utf-8")
    except UnicodeDecodeError:
        return None
    return text if text.isprintable() and "  " not in text else None


def piece():
    names, values = PICK.get(kind, (NAMES, VALUES))
    r = rng.random()
    if r < (0.4 if kind == "holes" else 0.08):
        return ""
    if r < (0.7 if kind == "holes" else 0.16):
        return rng.choice([pack(rng.choice(names)).replace("=", "%3D"), "=", "=" + pack(rng.choice(values))])
    if kind == "stray" or r < 0.24:
        bits = ["%", "%4", "%g1", "%%41", "%4%31", "%2", "%25", "%2541", "a", "+", "%C3%A9", "5", "%-", "%+1"]
        return rng.choice(["rate", "off", "%"]) + "=" + "".join(rng.choice(bits) for _ in range(rng.randint(1, 4)))
    return pack(rng.choice(names)).replace("=", "%3D") + "=" + pack(rng.choice(values))


forms = [str(t)]
for _ in range(t):
    pieces, room, known = [], size if kind == "full" else rng.randint(0, size), {}
    while room > 0:
        p = piece()
        cut = p.partition("=")
        name = readable(cut[0])
        if name is None or readable(cut[2]) is None:
            p, name = "", None
        room -= len(p) + 1
        if room < 0:
            break
        pieces.append(p)
        if p and name is not None:
            known[name] = 1
    asked = list(known)
    rng.shuffle(asked)
    asked = asked[:rng.randint(1, 8)]
    for extra in rng.sample(["phone", "ITEM", "item", "chai+%26+co", "note"], 2):
        if extra not in asked:
            asked.append(extra)
    forms += ["?" + "&".join(pieces), str(len(asked))] + [json.dumps(x, ensure_ascii=False) for x in asked]
sys.stdout.reconfigure(encoding="utf-8")
print("\n".join(forms))
