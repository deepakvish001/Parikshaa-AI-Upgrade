"""The kit in front of every problem's `=== viz` program (docs/content/SESSION-BRIEF-ML.md, "The picture").

The program describes a scene and the kit prints it as one JSON document (`parikshaa.visual/scene@1`, checked by
packages/core/src/scene.ts). Only the numbers it works out here reach the page: no code does.
"""
import itertools as _it
import json as _json
import math

MAIN, SECOND, THIRD, GOOD, BAD, MUTE = "main", "second", "third", "good", "bad", "mute"
_doc = {"schema": "parikshaa.visual/scene@1", "controls": [], "marks": [], "scenes": []}
_seen = {}


def _r(v):
    """A number in four significant digits, so a scene stays small."""
    v = float(v)
    if not math.isfinite(v):
        raise SystemExit("viz: a value is not finite: " + repr(v))
    v = float("%.4g" % v)
    return int(v) if v == int(v) and abs(v) < 1e9 else v


def _t(en, hg=None):
    return {"en": str(en)} if hg is None else {"en": str(en), "hi-Latn": str(hg)}


def _name(v):
    """A name: a string, or (English, Hinglish)."""
    return _t(*v) if isinstance(v, (tuple, list)) else v


def _pts(points):
    return [[_r(x), _r(y)] for x, y in points]


def _mark(m):
    key = _json.dumps(m, sort_keys=True)
    if key not in _seen:
        _seen[key] = len(_doc["marks"])
        _doc["marks"].append(m)
    return _seen[key]


def _opt(m, **more):
    m.update({k: v for k, v in more.items() if v not in (None, False)})
    return m


def grid(lo, hi, n):
    """n values from lo to hi, both included."""
    return [lo + (hi - lo) * i / (n - 1) for i in range(n)]


def line(points, tone=MAIN, dashed=False):
    return _mark(_opt({"type": "line", "points": _pts(points), "tone": tone}, dashed=dashed))


def curve(f, lo, hi, tone=MAIN, n=81, dashed=False):
    """The graph of f from lo to hi."""
    return line([(x, f(x)) for x in grid(lo, hi, n)], tone, dashed)


def area(points, tone=MAIN):
    """The space between a line and the plot's floor."""
    return _mark({"type": "area", "points": _pts(points), "tone": tone})


def dots(points, tone=MAIN, shape=None, big=False, labels=None):
    """shape: circle (as it is), square or cross."""
    return _mark(_opt({"type": "dots", "points": _pts(points), "tone": tone}, shape=shape, big=big, labels=labels))


def arrows(pairs, tone=MAIN, dashed=False):
    """Each pair is (x1, y1, x2, y2)."""
    return _mark(_opt({"type": "arrows", "pairs": [[_r(v) for v in p] for p in pairs], "tone": tone}, dashed=dashed))


def segments(pairs, tone=MUTE, dashed=False):
    return _mark(_opt({"type": "segments", "pairs": [[_r(v) for v in p] for p in pairs], "tone": tone}, dashed=dashed))


def rects(boxes, tone=MAIN, labels=None):
    """Each box is (x1, y1, x2, y2)."""
    return _mark(_opt({"type": "rects", "boxes": [[_r(v) for v in b] for b in boxes], "tone": tone}, labels=labels))


def words(x, y, en, hg=None, tone=MUTE):
    return _mark({"type": "words", "at": [_r(x), _r(y)], "text": _t(en, hg), "tone": tone})


def plot(x, y, marks, x_label=None, y_label=None, equal=False, title=None, y_down=False, hide_numbers=None, plain=False):
    """Axes from x = (lo, hi), y = (lo, hi), with marks made by line, curve, area, dots, arrows, segments, rects, words.
    y_down: y grows downwards, so row 0 of a photo stands at the top (give y and the marks as they are: rows, not H - row).
    x_label and y_label: "score", or ("score", "Hinglish"). hide_numbers: "x", "y" or "xy", for an axis whose numbers mean nothing.
    plain: 12500 and 0.0004 in full, not 12.5k and 4.0e-4."""
    return _opt({"type": "plot", "x": [_r(x[0]), _r(x[1])], "y": [_r(y[0]), _r(y[1])], "marks": list(marks)}, xLabel=_name(x_label), yLabel=_name(y_label), equal=equal, yDown=y_down, hideNumbers=hide_numbers, plain=plain, title=title and _t(*title))


def cells(rows, tones=None, heat=None, row_names=None, col_names=None, title=None):
    """A table. Numbers are shown short; None is an empty cell. tones: a table of the same shape, None for plain."""
    shown = [[c if c is None or isinstance(c, str) else _r(c) for c in row] for row in rows]
    return _opt({"type": "cells", "rows": shown}, tones=tones and [list(t) for t in tones], heat=heat and [_r(heat[0]), _r(heat[1])], rowNames=row_names, colNames=col_names, title=title and _t(*title))


def bars(names, values, range, tones=None, title=None, shown=None, plain=False):
    """A value of None is one not known yet: its bar is a gap. shown: how to write each, as a format ("%.4f") or a list of strings.
    plain: 12500 and 0.0004 in full."""
    if isinstance(shown, str):
        shown = ["" if v is None else shown % v for v in values]
    return _opt({"type": "bars", "names": [str(n) for n in names], "values": [None if v is None else _r(v) for v in values], "range": [_r(range[0]), _r(range[1])]}, shown=shown and [str(s) for s in shown], plain=plain, tones=tones, title=title and _t(*title))


def net(nodes, edges, title=None, arrows=True):
    """arrows=False: plain lines, for a graph whose edges have no direction. nodes: (id, x, y, text, tone) with x and y from 0 to 1; edges: (from, to), (from, to, text) or (from, to, text, tone)."""
    ns = [{"id": n[0], "x": _r(n[1]), "y": _r(n[2]), "text": str(n[3]), "tone": n[4] if len(n) > 4 else MUTE} for n in nodes]
    es = [_opt({"from": e[0], "to": e[1]}, text=e[2] if len(e) > 2 else None, tone=e[3] if len(e) > 3 else None) for e in edges]
    return _opt({"type": "net", "nodes": ns, "edges": es, **({} if arrows else {"arrows": False})}, title=title and _t(*title))


def frame(en, hg, panels, readouts=()):
    """One step: what to notice, in both languages; one or two panels; readouts of (label, value) or (label, value, tone);
    a label is a string, or (English, Hinglish)."""
    f = {"caption": _t(en, hg), "panels": list(panels) if isinstance(panels, (list, tuple)) else [panels]}
    if readouts:
        f["readouts"] = [_opt({"label": _name(r[0]) if isinstance(r[0], (tuple, list)) else str(r[0]), "value": r[1] if isinstance(r[1], str) else "%.4g" % r[1]}, tone=r[2] if len(r) > 2 else None) for r in readouts]
    return f


def slider(id, en, hg, values, start=0):
    """A value may be (English, Hinglish) here and in choice: frames gets the English."""
    return ("slider", id, en, hg, list(values), start)


def choice(id, en, hg, values, start=0):
    return ("choice", id, en, hg, list(values), start)


def scene(frames, *controls):
    """frames(value of the 1st control, value of the 2nd, ...) gives the list of frames for those values."""
    for kind, id, en, hg, values, start in controls:
        _doc["controls"].append({"id": id, "kind": kind, "label": _t(en, hg), "values": [v if isinstance(v, str) else _name(v) if isinstance(v, (tuple, list)) else "%.4g" % v for v in values], "start": start})
    for at in _it.product(*(c[4] for c in controls)):
        _doc["scenes"].append({"frames": list(frames(*[v[0] if isinstance(v, (tuple, list)) else v for v in at]))})
    print(_json.dumps(_doc, ensure_ascii=False, separators=(",", ":")))
