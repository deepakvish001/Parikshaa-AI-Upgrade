/**
 * What runs a lab's cells on the code judge (docs/learn/DATA-LABS.md §3): the learner's cells, one after the other in one
 * space as their notebook does, then one variable written out as plain data. It is never told what the right answer is:
 * that is held against what comes out, outside the judge (lab-check.ts).
 *
 * A cell that fails does not stop the ones after it: a learner's scratch cell should not cost them the check. Nothing
 * draws here: the judge has no matplotlib, so what charts are made with does nothing.
 */
export const LAB_MARK = "<<lab-3f9c>>";
/** What the variable may take when written out; more, and only its size is said. A run may print 1 MiB. */
const MOST_CHARS = 900_000;

export const LAB_DRIVER = `import ast, base64, builtins, gzip, io, json, os, sys, tempfile, types

MARK, MOST_CHARS, MOST_ROWS = ${JSON.stringify(LAB_MARK)}, ${MOST_CHARS}, 200_000


class Nothing:
    """Stands for whatever draws: every call and part of it is again nothing."""

    def __call__(self, *a, **k):
        return self

    def __getattr__(self, name):
        if name.startswith("__"):
            raise AttributeError(name)
        return self

    def __getitem__(self, key):
        return self

    def __setitem__(self, key, value):
        pass

    def __iter__(self):
        return iter((self, self))

    def __enter__(self):
        return self

    def __exit__(self, *a):
        return False


nothing = Nothing()


class NoCharts:
    """Finds matplotlib, and every part of it, as a module of nothing."""

    def find_spec(self, name, path=None, target=None):
        if name.split(".")[0] not in ("matplotlib", "lab_charts"):
            return None
        import importlib.machinery

        return importlib.machinery.ModuleSpec(name, self, is_package=True)

    def create_module(self, spec):
        module = types.ModuleType(spec.name)
        module.__getattr__ = lambda part: getattr(nothing, part)
        module.plot = nothing
        return module

    def exec_module(self, module):
        pass


class Sink(io.TextIOBase):
    def write(self, text):
        return len(text)


def no_input(prompt=""):
    raise RuntimeError("input() does not work in a notebook. Write the value in the cell instead.")


def plain(v):
    """A value as (kind, JSON)."""
    if v is None or type(v).__name__ in ("NAType", "NaTType"):
        return None, None
    if type(v).__module__ == "numpy" and hasattr(v, "item"):
        v = v.item()
    if isinstance(v, bool):
        return "bool", v
    if isinstance(v, int):
        return "number", v
    if isinstance(v, float):
        if v != v:
            return None, None
        return "number", v if v not in (float("inf"), float("-inf")) else ("inf" if v > 0 else "-inf")
    if hasattr(v, "isoformat"):
        at = v.isoformat()
        return "date", at if "T" in at else at + "T00:00:00" if len(at) == 10 else at
    return "text", str(v)[:300]


def column(values):
    made = [plain(v) for v in values]
    kinds = {k for k, _ in made if k is not None}
    if not kinds:
        return {"k": "none", "n": len(made)}
    kind = kinds.pop() if len(kinds) == 1 else "text"
    out = [x if x is None or kind != "text" else str(x) for _, x in made]
    if kind in ("text", "date"):
        # Names repeat: each is written once.
        names = {}
        codes = [-1 if x is None else names.setdefault(x, len(names)) for x in out]
        return {"k": kind, "d": list(names), "c": codes}
    return {"k": kind, "v": out}


def labels(index):
    return [column(index.get_level_values(i).tolist()) for i in range(index.nlevels)]


def written(v):
    pandas, numpy = sys.modules.get("pandas"), sys.modules.get("numpy")
    kind = type(v).__name__[:60]
    if pandas is not None and isinstance(v, pandas.DataFrame):
        names = [" / ".join(map(str, c)) if isinstance(c, tuple) else str(c) for c in v.columns]
        out = {"t": "table", "type": kind, "n": len(v), "names": [n[:200] for n in names[:200]]}
        if len(v) > MOST_ROWS or len(names) > 200:
            return {**out, "cut": True}
        return {**out, "columns": [column(v.iloc[:, i].tolist()) for i in range(len(names))]}
    if pandas is not None and isinstance(v, pandas.Series):
        out = {"t": "series", "type": kind, "n": len(v)}
        return {**out, "cut": True} if len(v) > MOST_ROWS else {**out, "values": column(v.tolist()), "index": labels(v.index)}
    if numpy is not None and isinstance(v, numpy.ndarray) and v.ndim == 2:
        out = {"t": "table", "type": kind, "n": len(v), "names": [str(i) for i in range(min(v.shape[1], 200))]}
        return {**out, "cut": True} if v.size > MOST_ROWS or v.shape[1] > 200 else {**out, "columns": [column(v[:, i].tolist()) for i in range(v.shape[1])]}
    if isinstance(v, dict):
        out = {"t": "dict", "type": kind, "n": len(v)}
        return {**out, "cut": True} if len(v) > MOST_ROWS else {**out, "values": column(v.values()), "index": [column(v.keys())]}
    if isinstance(v, (list, tuple)) or (pandas is not None and isinstance(v, (pandas.Index, pandas.api.extensions.ExtensionArray))) or (numpy is not None and isinstance(v, numpy.ndarray) and v.ndim == 1):
        out = {"t": "list", "type": kind, "n": len(v)}
        return {**out, "cut": True} if len(v) > MOST_ROWS else {**out, "values": column(v if isinstance(v, (list, tuple)) else v.tolist())}
    k, x = plain(v)
    if k in ("number", "bool", "date") or isinstance(v, str):
        return {"t": "one", "type": kind, "k": k, "v": x}
    return {"t": "other", "type": kind}


def main():
    asked = json.loads(sys.stdin.read())
    real = os.dup(1)
    away = os.open(os.devnull, os.O_WRONLY)
    os.dup2(away, 1)
    folder = tempfile.mkdtemp()
    os.chdir(folder)
    for name, text in asked["files"].items():
        if isinstance(text, dict):
            text = gzip.decompress(base64.b64decode(text["gz"])).decode()
        with open(name, "w", encoding="utf-8", newline="") as f:
            f.write(text)
    sys.stdin, sys.stdout, sys.stderr = io.StringIO(""), Sink(), Sink()
    builtins.input = no_input
    sys.meta_path.insert(0, NoCharts())
    if any("pandas" in c for c in asked["cells"]):
        try:
            import pandas

            pandas.set_option("plotting.backend", "lab_charts")
        except Exception:
            pass
    space = {"__name__": "__main__", "__builtins__": builtins}
    errors, last = [], None
    for at, source in enumerate(asked["cells"]):
        name, last = f"<cell {at}>", None
        try:
            tree = ast.parse(source, name)
            value = ast.Expression(tree.body.pop().value) if tree.body and isinstance(tree.body[-1], ast.Expr) else None
            exec(compile(tree, name, "exec"), space)
            if value is not None:
                last = eval(compile(value, name, "eval"), space)
        except BaseException as error:
            line, step = getattr(error, "lineno", None) if isinstance(error, SyntaxError) else None, error.__traceback__
            while step is not None:
                if step.tb_frame.f_code.co_filename == name:
                    line = step.tb_lineno
                step = step.tb_next
            try:
                said = str(error.msg if isinstance(error, SyntaxError) else error)[:400]
            except Exception:
                said = ""
            if len(errors) < 50:
                errors.append({"cell": at, "line": line if isinstance(line, int) else None, "name": type(error).__name__[:60], "text": said})
    want = asked["want"]
    there = want is None or want in space
    made = None
    if there:
        try:
            made = written(last if want is None else space[want])
            if len(json.dumps(made)) > MOST_CHARS:
                made = {k: made[k] for k in ("t", "type", "n", "names") if k in made} | {"cut": True}
        except Exception:
            made = {"t": "other", "type": "?"}
    said = "\\n" + MARK + json.dumps({"errors": errors, "there": there, "made": made}, allow_nan=False) + "\\n"
    data = said.encode()
    while data:
        data = data[os.write(real, data):]
    os._exit(0)


main()
`;
