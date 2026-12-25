import sys


def main():
    rows = sys.stdin.read().split("\n")
    files = {}
    for row in rows[1:int(rows[0]) + 1]:
        path, text = row.split("|")
        if text and not path.lower().endswith(".tmp"):
            files[path] = text

    def clean(path):
        folder, name = path.rsplit("/", 1)
        return folder + "/" + name.lower().replace(" ", "_")

    done = {p: t for p, t in files.items() if clean(p) == p}
    for path in sorted(files):
        if path in done:
            continue
        want = clean(path)
        folder, name = want.rsplit("/", 1)
        if "." in name:
            stem, ext = name.rsplit(".", 1)
            ext = "." + ext
        else:
            stem, ext = name, ""
        k = 2
        while want in done:
            want = f"{folder}/{stem}_{k}{ext}"
            k += 1
        done[want] = files[path]
    folders = set()
    for path in done:
        parts = path.split("/")[:-1]
        for i in range(1, len(parts) + 1):
            folders.add("/".join(parts[:i]))
    print("folders", len(folders))
    for path in sorted(done):
        print(path + "|" + done[path])


main()
