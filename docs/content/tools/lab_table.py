"""What the table makers of the labs share (docs/content/LAB.md): a CSV as bytes, the same on every run."""
import csv
import io
import pathlib


def folder(lab):
    """Where a lab's files are kept, made if it is new."""
    out = pathlib.Path(__file__).resolve().parents[3] / "content" / "labs" / lab
    out.mkdir(parents=True, exist_ok=True)
    return out


def write(path, head, rows):
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(head)
    w.writerows(rows)
    path.write_bytes(out.getvalue().encode())
