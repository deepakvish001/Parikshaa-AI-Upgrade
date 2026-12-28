import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
STAY = "ABCMRTZabcdeghimnorstuyz0123456789-._~"
SIGNS = "!'()*&/?#=+:;,@$%[]{}|^`<>\\\""
FAR = "éñüçöß₹€£°½मसालढबचयगरपतதமழਢਬবল茶"
EMOJI = "😀🍛🫓🍵🌶🎉🚚"


def name(size):
    out = []
    while len(out) < size:
        r = rng.random()
        if kind == "plain":
            out.append(rng.choice(STAY + "   "))
        elif kind == "signs":
            out.append(rng.choice(SIGNS if r < 0.6 else STAY + " "))
        elif kind == "five":
            out.append(rng.choice("!'()*" if r < 0.4 else STAY))
        elif kind == "far":
            out.append(rng.choice(FAR if r < 0.7 else STAY + " "))
        elif kind == "emoji":
            out.append(rng.choice(EMOJI if r < 0.5 else FAR if r < 0.7 else STAY + " "))
        elif kind == "percent":
            out += list(rng.choice(["%20", "%41", "%e2", "%", "%%", "%zz", "%2F", "%2"]) if r < 0.5 else rng.choice(STAY))
        else:
            out.append(rng.choice(STAY if r < 0.45 else " " if r < 0.55 else SIGNS if r < 0.75 else FAR if r < 0.9 else EMOJI))
    return "".join(out[:size]).replace("  ", " a").replace("  ", " a")


print("\n".join([str(n)] + ['"' + name(size if n == 1 or n >= 1000 else rng.randint(1, size)) + '"' for _ in range(n)]))
