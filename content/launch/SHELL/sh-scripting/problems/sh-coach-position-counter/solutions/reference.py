import re
import sys


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(1, int(lines[0]) + 1):
        ac = sleeper = general = other = 0
        for code in lines[i].split():
            if re.fullmatch(r"[ABH][0-9]{1,2}", code):
                ac += 1
            elif re.fullmatch(r"S[0-9]{1,2}", code):
                sleeper += 1
            elif code in ("GEN", "UR"):
                general += 1
            else:
                other += 1
        print(f"AC={ac} SLEEPER={sleeper} GENERAL={general} OTHER={other}")


main()
