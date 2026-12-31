# Labs' notebook, inside the learner's browser (docs/learn/DATA-LABS.md §2): runs one cell and says what it made, as plain
# data the page draws itself. No HTML of a learner's ever leaves here: a table goes as its cells, a chart as a PNG.
import ast
import base64
import builtins
import io
import json
import linecache
import os
import sys
import time
import traceback
import types

MOST_TEXT = 100_000
MOST_ROWS, EDGE_ROWS = 20, 5
MOST_COLUMNS, EDGE_COLUMNS = 20, 8
MOST_CELL = 200
MOST_VARIABLES = 100
MOST_CHARTS = 12

os.environ["MPLBACKEND"] = "agg"


class Out:
    """What a cell prints, sent on as it comes, up to a limit."""

    encoding = "utf-8"

    def __init__(self, error):
        self.error = error

    def write(self, text):
        text = str(text)
        room = cell["room"]
        if room > 0 and text:
            if waiting and waiting[0] is not self:
                send_text()
            if not waiting:
                waiting.append(self)
            waiting.append(text[:room])
            cell["room"] = room - len(text)
            if cell["room"] <= 0:
                send_text()
                say({"kind": "cut"})
            elif time.monotonic() - cell["sent"] > 0.1:
                send_text()
        return len(text)

    def flush(self):
        send_text()

    def isatty(self):
        return False


# Text not sent yet: whose it is, then its pieces. A message for each print would be a hundred thousand of them.
waiting = []


def send_text():
    cell["sent"] = time.monotonic()
    if waiting:
        error, text = waiting[0].error, "".join(waiting[1:])
        waiting.clear()
        say({"kind": "text", "error": error, "text": text})


def no_input(prompt=""):
    raise RuntimeError("input() does not work in a notebook. Write the value in the cell instead.")


def short(value, most=MOST_CELL):
    text = str(value)
    return text if len(text) <= most else text[: most - 1] + "…"


def table_of(frame):
    """A DataFrame as its cells, in pandas' own words; None when only pandas can lay it out (levels in a header)."""
    if frame.columns.nlevels > 1 or frame.index.nlevels > 1:
        return None
    import pandas as pd
    from pandas.io.formats.format import DataFrameFormatter

    rows, columns = frame.shape
    cut_rows, cut_columns = rows > MOST_ROWS, columns > MOST_COLUMNS
    if cut_rows:
        frame = pd.concat([frame.iloc[:EDGE_ROWS], frame.iloc[-EDGE_ROWS:]])
    if cut_columns:
        frame = pd.concat([frame.iloc[:, :EDGE_COLUMNS], frame.iloc[:, -EDGE_COLUMNS:]], axis=1)
    maker = DataFrameFormatter(frame, max_rows=None, max_cols=None)
    cells = [[short(v.strip()) for v in maker.format_col(i)] for i in range(frame.shape[1])]
    number = [bool(pd.api.types.is_numeric_dtype(d) and not pd.api.types.is_bool_dtype(d)) for d in frame.dtypes]
    return {
        "kind": "table",
        "columns": [short(c) for c in frame.columns],
        "number": number,
        "index": [short(i) for i in frame.index],
        "rows": [list(row) for row in zip(*cells)] if cells else [[] for _ in range(len(frame))],
        "of": [rows, columns],
        "gapRow": EDGE_ROWS if cut_rows else None,
        "gapColumn": EDGE_COLUMNS if cut_columns else None,
    }


def charts():
    """Every figure the cell left open, as pictures; they are closed, so the next cell starts clean."""
    plt = sys.modules.get("matplotlib.pyplot")
    if plt is None:
        return 0
    made = 0
    for number in plt.get_fignums():
        if made < MOST_CHARTS:
            figure = plt.figure(number)
            if figure.get_axes():
                picture = io.BytesIO()
                figure.savefig(picture, format="png", dpi=110, bbox_inches="tight", facecolor="white")
                titles = [t for t in [figure.get_suptitle(), *(a.get_title() for a in figure.get_axes())] if t]
                say({"kind": "chart", "png": base64.b64encode(picture.getvalue()).decode(), "title": short(". ".join(titles))})
                made += 1
        plt.close(number)
    return made


def drawn(value):
    """What a drawing call answers with (`<Axes: …>`): the chart says it better."""
    if isinstance(value, (list, tuple)):
        return len(value) > 0 and all(drawn(v) for v in value)
    if type(value).__name__ == "ndarray" and value.dtype == object:
        return value.size > 0 and all(drawn(v) for v in value.flat)
    return type(value).__module__.startswith("matplotlib.")


def show(value):
    pandas = sys.modules.get("pandas")
    if pandas is not None and isinstance(value, pandas.DataFrame):
        table = table_of(value)
        if table is not None:
            return say(table)
    text = repr(value)
    say({"kind": "value", "text": text if len(text) <= MOST_TEXT else text[:MOST_TEXT] + "…"})


def shape_of(value):
    pandas, numpy = sys.modules.get("pandas"), sys.modules.get("numpy")
    if pandas is not None and isinstance(value, pandas.DataFrame):
        return f"{len(value):,} rows, {value.shape[1]:,} columns"
    if pandas is not None and isinstance(value, (pandas.Series, pandas.Index)):
        return f"{len(value):,} values"
    if numpy is not None and isinstance(value, numpy.ndarray):
        return " × ".join(f"{n:,}" for n in value.shape) or "one value"
    if isinstance(value, (list, tuple, set, dict, str)):
        return f"{len(value):,} long"
    if isinstance(value, (int, float, bool)):
        return short(repr(value), 40)
    return ""


def variables():
    listed = []
    for name, value in list(space.items()):
        if name.startswith("_") or name in given or isinstance(value, (types.ModuleType, types.FunctionType, type)):
            continue
        try:
            listed.append([short(name, 60), short(type(value).__name__, 60), shape_of(value)])
        except Exception:
            listed.append([short(name, 60), short(type(value).__name__, 60), ""])
        if len(listed) == MOST_VARIABLES:
            break
    return listed


def trouble(error, name):
    """An error as a learner needs it: its name, its words, and where in their cells it happened."""
    if isinstance(error, SyntaxError) and error.filename == name:
        return {"kind": "error", "name": type(error).__name__, "text": short(error.msg, 4000), "line": error.lineno, "where": []}
    places = [f for f in traceback.extract_tb(error.__traceback__) if f.filename.startswith("<cell ")]
    own = [f for f in places if f.filename == name]
    try:
        text = short(error, 4000)
    except Exception:
        text = ""
    if isinstance(error, SystemExit):
        text = "The cell stopped itself."
    if isinstance(error, ModuleNotFoundError):
        text += ". This notebook has numpy, pandas, matplotlib, scipy and scikit-learn."
    return {
        "kind": "error",
        "name": type(error).__name__,
        "text": text,
        "line": own[-1].lineno if own else None,
        "where": [[f.filename[6:-1], f.lineno, short(f.line or "")] for f in places[-8:]],
    }


async def run(source, number):
    cell.update(room=MOST_TEXT, sent=time.monotonic())
    waiting.clear()
    name = f"<cell {number}>"
    linecache.cache[name] = (len(source), None, source.splitlines(True), name)
    sys.stdout, sys.stderr = Out(False), Out(True)
    fine = True
    try:
        tree = ast.parse(source, name)
        last = None
        # As in Jupyter: the last line's value is shown, unless it ends with a semicolon.
        if tree.body and isinstance(tree.body[-1], ast.Expr) and not source.rstrip().endswith(";"):
            last = ast.Expression(tree.body.pop().value)
        for part, mode in ((tree, "exec"), (last, "eval")):
            if part is None:
                continue
            made = eval(compile(part, name, mode, flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT), space)
            if made is not None and type(made).__name__ == "coroutine" and made.cr_code.co_filename == name and made.cr_code.co_name == "<module>":
                made = await made
        count = charts()
        if last is not None and made is not None:
            space["_"] = made
            if not (count > 0 and drawn(made)):
                show(made)
    except BaseException as error:  # SystemExit and KeyboardInterrupt too: a cell never takes the notebook down.
        fine = False
        charts()
        say(trouble(error, name))
    send_text()
    return json.dumps({"fine": fine, "variables": variables()})


def say(what):
    if waiting:
        send_text()
    tell(json.dumps(what))


def begin(teller, folder="/home/pyodide"):
    global tell, space, given, cell
    tell = teller
    cell = {"room": 0, "sent": 0.0}
    space = {"__name__": "__main__", "__builtins__": builtins}
    given = set()
    builtins.input = no_input
    os.chdir(folder)
