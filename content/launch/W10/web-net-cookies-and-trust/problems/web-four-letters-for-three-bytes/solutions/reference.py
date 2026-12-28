import base64
import sys

rows = sys.stdin.buffer.read().split(b"\n")
out = []
for row in rows[1:int(rows[0]) + 1]:
    inside = row[3:-1]
    out.append(b'"' + (base64.b64encode(inside) if row[:1] == b"E" else base64.b64decode(inside, validate=True)) + b'"')
sys.stdout.buffer.write(b"\n".join(out) + b"\n")
