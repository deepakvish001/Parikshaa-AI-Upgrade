import sys


def main():
    s = sys.stdin.readline().strip()
    st = []
    for ch in s:
        if st and st[-1] == ch:
            st.pop()
        else:
            st.append(ch)
    print("".join(st) or "-")


main()
