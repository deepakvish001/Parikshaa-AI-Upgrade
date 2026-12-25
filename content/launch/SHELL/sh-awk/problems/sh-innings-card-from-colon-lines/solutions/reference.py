import sys

for row in sys.stdin.read().splitlines():
    parts = row.split(":")
    print("%s|%d|%s" % (parts[0], len(parts) - 1, parts[-1]))
