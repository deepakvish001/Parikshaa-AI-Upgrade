import sys

for line in sys.stdin.read().split("\n")[1:]:
    if not line:
        continue
    path, author = line.split(";")
    parts = path.split("/")
    folder = parts[0] if len(parts) > 1 else "-"
    name = parts[-1]
    dot = name.rfind(".")
    if dot < 0:
        title, kind = name, "none"
    else:
        title, kind = name[:dot], name[dot + 1:]
    title = title.replace("_", " ")
    print("|".join([folder, title, kind, author or "Unknown", str(len(title))]))
