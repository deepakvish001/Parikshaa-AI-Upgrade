"""Trace harness for dry runs (parikshaa.visual/trace@1), plan P04, lane 2B.

docs/learn/launch/F2-dryrun.md section 3.3: a DSA dry run is made by running
the item's own Python reference on one visible sample, under this harness, and
reading the watched variables at the lines the author marked (`# viz: <step>`).

One file, the single source of truth for the online gate and for an author
running it offline: scripts/content-schemas.mjs copies it into the API as
packages/api/src/content/viz-harness.ts, and packages/api/src/content-visuals.ts
puts it in front of a call `_viz_run("<base64 payload>")` to make one program
for the code runner. The payload is JSON: the nonce, the reference's source and
the visual's spec (with the Hinglish caption templates). The program reads the
sample from standard input like the reference would, and prints one line to
standard output: `VIZ <nonce> <json>`, the frames as raw layer states, the
captions in both languages, the reference's own printed output, and every
problem by step and hit.

Nothing here trusts the spec: every expression is parsed with `ast` and checked
against a short allow-list before anything runs, and is then evaluated by this
file's own small interpreter on a plain copy of the variables (lists, dicts,
numbers, strings), never on the program's live objects and never with eval.
The node side checks the nonce and runs the strict guard of
packages/core/src/visual.ts over everything this prints.

How a run becomes frames (the rules an author writes for):

- A marked line is snapped at its frame's next line or return, so a frame shows
  the line's effect. A comprehension, generator or lambda on the line runs in a
  frame of its own and never snaps; a line that runs again before its frame
  moves on (an inlined comprehension, a loop written on one line) is one hit.
- A caption that reads a variable the next lines set waits for them: up to 12
  lines of the same frame, never past the next marked line or the return (a
  loop that comes back to the same marked line is the next marked line: the
  waiting hit is snapped there, and its caption fails if the value is still
  missing, rather than merging two passes into one frame).
- Each step is marked on one line of each reference (F2 section 3.3): a frame
  names its step, and the player shows that step's one line.
- A name is read from the marked line's frame, else from the nearest caller in
  the reference that has it, else from the module. A name an expression reads
  but `watch` leaves out is read all the same, with a warning.
- `when` false skips the hit. At most 500 hits are kept (then tracing stops and
  the program runs to its end); `frames.max` of them are shown, `spread` evenly
  (the first and the last always, and every step that ran on a frame of its
  own where there is room) or the `first` ones, plus the `end` frame, which
  sees the last hit's variables and the module's globals as the program left
  them, and everything it printed. A step no frame shows is a warning.
- `focus` marks one cell `active` and `compare` up to 3 cells, in an array,
  stack, queue, map, grid or tree layer. A vars or text layer has no mark in
  the doc (a variable is marked when its value changes; a warning names the
  steps); an output layer needs none (the player shows what a frame printed).
- Values as a caption shows them: numbers as Python prints them (floats to 6
  significant digits), true/false, — for None, lists as [1, 2], dicts as
  (key: value); `join(x)` joins with ", " (or the separator given). A filled
  hole is cut to 120 characters, a caption may be 400.
- Sets and dict views are copied sorted, so a run does not depend on the hash
  seed; the node side runs every visual twice and refuses one whose frames
  differ. Python's own behaviour can differ between versions (how many
  comparisons a sort makes): the runner's Python 3.11 decides.

An author's own run, without the API:
`python3 viz_harness.py --payload payload.json < sample.txt`, the payload being
`{"nonce": "x", "src": "<reference.py>", "spec": <the visual's data>, "hg": <its
Hinglish data or null>}`; or for whole stage folders:
`node packages/api/dist/content-visuals-cli.js --folder content/launch/S1 --unsafe-local`.

Python 3.11 (the runner image) or later; the standard library only.
"""

import ast
import base64
import io
import json
import math
import re
import sys
import threading
import tokenize

HARNESS = "viz-harness"
VERSION = 1

# The caps of F2 section 3.2.1 and 3.3.
MAX_HITS = 500
MAX_PASSES = 200_000
MAX_LIST = 200
MAX_TOP_LIST = 2_000
MAX_DICT = 100
MAX_TOP_DICT = 1_000
MAX_RUN_NODES = 2_000_000
MAX_STR = 200
MAX_DEPTH = 4
MAX_NODES = 50_000
MAX_SNAPSHOT = 64 * 1024
MAX_EXPR = 80
MAX_HOLE = 120
MAX_CAPTION = 400
MAX_CELLS = 400
MAX_GRID = 40
MAX_LINES = 200
MAX_LINE = 300
MAX_REPLY = 900 * 1024
SAFE_INT = 2**53

STEP_ID = re.compile(r"^[a-z0-9_-]{1,30}$")
LAYER_ID = re.compile(r"^[A-Za-z0-9_-]{1,40}$")
WATCH_NAME = re.compile(r"^[A-Za-z_][A-Za-z0-9_]{0,30}$")
# A comment's trailing marker: the whole comment, or its end after other words (`# the total  # viz: sum`), as
# stripVizMarkers (packages/core/src/visual.ts) takes it off the line the learner reads.
MARKER = re.compile(r"(?:^|[ \t])# viz: ([a-z0-9_-]+)[ \t]*$")
LOOSE_MARKER = re.compile(r"(?:#|//)\s*viz\s*:")
LINE_MARKER = re.compile(r"(?://|#) viz: [a-z0-9_-]+[ \t]*$")
RESERVED = {"$out": "__viz_out__", "$stdout": "__viz_stdout__"}
RESERVED_NAMES = set(RESERVED.values())
FUNCTIONS = {"len", "min", "max", "abs", "sum", "join", "list"}
LAYERS = {
    "array": {"id", "layer", "label", "value", "pointers", "index_base"},
    "vars": {"id", "layer", "label", "names"},
    "stack": {"id", "layer", "label", "value"},
    "queue": {"id", "layer", "label", "value"},
    "map": {"id", "layer", "label", "value", "sort"},
    "grid": {"id", "layer", "label", "value"},
    "tree": {"id", "layer", "label", "value", "from"},
    "output": {"id", "layer", "label"},
    "text": {"id", "layer", "label"},
}
TONES = {"pen", "red", "tick", "ai"}
INNER_CODE = {"<genexpr>", "<listcomp>", "<dictcomp>", "<setcomp>", "<lambda>"}
MAX_WAIT = 12
CONTROL = re.compile(r"[\x00-\x08\x0a-\x1f\x7f]")
PROSE_CONTROL = re.compile(r"[\x00-\x1f\x7f]")


class SpecError(Exception):
    """The spec cannot be traced: said before the program runs."""


class EvalError(Exception):
    """An expression could not be worked out on this hit."""


class Unbound(EvalError):
    """A watched name has no value yet at this hit."""


# ---------------------------------------------------------------- expressions


def _parse(text, where):
    if not isinstance(text, str) or text.strip() == "":
        raise SpecError(f"{where}: an empty expression")
    if len(text) > MAX_EXPR:
        raise SpecError(f"{where}: the expression {text!r} is longer than {MAX_EXPR} characters")
    source = text
    for name, inner in RESERVED.items():
        source = source.replace(name, inner)
    if "$" in source:
        found = re.search(r"\$[A-Za-z_]*", source)
        raise SpecError(f"{where}: {found.group(0) if found else '$'} is not known; only $out and $stdout")
    try:
        tree = ast.parse(source.strip(), mode="eval")
    except SyntaxError:
        raise SpecError(f"{where}: {text!r} is not an expression") from None
    return tree


def _check(tree, text, where, used):
    """The allow-list (F2 section 3.2.1): refuses anything else, naming it."""
    funcs = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Call):
            if not isinstance(node.func, ast.Name) or node.func.id not in FUNCTIONS:
                raise SpecError(f"{where}: {text!r} calls something other than {', '.join(sorted(FUNCTIONS))}")
            if node.keywords or any(isinstance(a, ast.Starred) for a in node.args):
                raise SpecError(f"{where}: {text!r} passes a keyword or a starred argument")
            funcs.add(id(node.func))
    for node in ast.walk(tree):
        if isinstance(node, (ast.Expression, ast.Load, ast.Call, ast.Tuple, ast.List, ast.Slice)):
            if isinstance(node, ast.Slice) and node.step is not None:
                raise SpecError(f"{where}: {text!r} has a slice with a step")
            continue
        if isinstance(node, ast.Name):
            if id(node) in funcs:
                continue
            if node.id in RESERVED_NAMES:
                continue
            if node.id.startswith("_") or not WATCH_NAME.match(node.id):
                raise SpecError(f"{where}: {text!r} uses the name {node.id}, which is not a variable a dry run may read")
            used.add(node.id)
            continue
        if isinstance(node, ast.Constant):
            if node.value is None or isinstance(node.value, (bool, int, float, str)):
                continue
            raise SpecError(f"{where}: {text!r} has a constant of a kind not allowed")
        if isinstance(node, ast.Attribute):
            if node.attr.startswith("_"):
                raise SpecError(f"{where}: {text!r} reads .{node.attr}, which starts with _")
            continue
        if isinstance(node, ast.BinOp):
            if isinstance(node.op, (ast.Add, ast.Sub, ast.Mult, ast.FloorDiv, ast.Mod)):
                continue
            raise SpecError(f"{where}: {text!r} uses the operator {type(node.op).__name__}; only + - * // %")
        if isinstance(node, (ast.Add, ast.Sub, ast.Mult, ast.FloorDiv, ast.Mod, ast.USub, ast.UAdd, ast.Not, ast.And, ast.Or)):
            continue
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.USub, ast.UAdd, ast.Not)):
            continue
        if isinstance(node, ast.BoolOp):
            continue
        if isinstance(node, ast.Compare):
            continue
        if isinstance(node, (ast.Eq, ast.NotEq, ast.Lt, ast.LtE, ast.Gt, ast.GtE, ast.In, ast.NotIn)):
            continue
        if isinstance(node, ast.Subscript):
            continue
        raise SpecError(f"{where}: {text!r} uses {type(node).__name__}, which a dry run does not allow")
    return tree


def compile_expr(text, where, used):
    """An expression, checked; the variables it reads go into `used`."""
    return _check(_parse(text, where), text, where, used)


class VizObj(dict):
    """A copied object: its public attributes, read with a dot."""


def _cap_size(value):
    if isinstance(value, (str, list, tuple)) and len(value) > 10_000:
        raise EvalError("a value grew past 10,000 items")
    if isinstance(value, int) and not isinstance(value, bool) and value.bit_length() > 4096:
        raise EvalError("a number grew past 4,096 bits")
    return value


def evaluate(tree, env):
    return _ev(tree.body, env)


def _ev(node, env):
    if isinstance(node, ast.Constant):
        return node.value
    if isinstance(node, ast.Name):
        if node.id in env:
            return env[node.id]
        raise Unbound(f"{node.id} has no value here")
    if isinstance(node, ast.BinOp):
        a = _ev(node.left, env)
        b = _ev(node.right, env)
        op = node.op
        try:
            if isinstance(op, ast.Mult) and (isinstance(a, (str, list, tuple)) or isinstance(b, (str, list, tuple))):
                seq, n = (a, b) if isinstance(a, (str, list, tuple)) else (b, a)
                if not isinstance(n, int) or len(seq) * max(n, 0) > 10_000:
                    raise EvalError("a repeated text or list would be too long")
            if isinstance(op, ast.Add):
                return _cap_size(a + b)
            if isinstance(op, ast.Sub):
                return _cap_size(a - b)
            if isinstance(op, ast.Mult):
                return _cap_size(a * b)
            if isinstance(op, ast.FloorDiv):
                return a // b
            if isinstance(op, ast.Mod):
                if isinstance(a, str):
                    raise EvalError("% formats text; not allowed")
                return a % b
        except EvalError:
            raise
        except Exception as error:
            raise EvalError(f"{type(error).__name__}: {error}") from None
    if isinstance(node, ast.UnaryOp):
        v = _ev(node.operand, env)
        try:
            if isinstance(node.op, ast.USub):
                return -v
            if isinstance(node.op, ast.UAdd):
                return +v
            return not v
        except Exception as error:
            raise EvalError(f"{type(error).__name__}: {error}") from None
    if isinstance(node, ast.BoolOp):
        if isinstance(node.op, ast.And):
            v = True
            for x in node.values:
                v = _ev(x, env)
                if not v:
                    return v
            return v
        v = False
        for x in node.values:
            v = _ev(x, env)
            if v:
                return v
        return v
    if isinstance(node, ast.Compare):
        left = _ev(node.left, env)
        for op, right_node in zip(node.ops, node.comparators):
            right = _ev(right_node, env)
            try:
                if isinstance(op, ast.Eq):
                    ok = left == right
                elif isinstance(op, ast.NotEq):
                    ok = left != right
                elif isinstance(op, ast.Lt):
                    ok = left < right
                elif isinstance(op, ast.LtE):
                    ok = left <= right
                elif isinstance(op, ast.Gt):
                    ok = left > right
                elif isinstance(op, ast.GtE):
                    ok = left >= right
                elif isinstance(op, ast.In):
                    ok = left in right
                else:
                    ok = left not in right
            except Exception as error:
                raise EvalError(f"{type(error).__name__}: {error}") from None
            if not ok:
                return False
            left = right
        return True
    if isinstance(node, ast.Subscript):
        value = _ev(node.value, env)
        if isinstance(node.slice, ast.Slice):
            lo = None if node.slice.lower is None else _ev(node.slice.lower, env)
            hi = None if node.slice.upper is None else _ev(node.slice.upper, env)
            try:
                return value[lo:hi]
            except Exception as error:
                raise EvalError(f"{type(error).__name__}: {error}") from None
        key = _ev(node.slice, env)
        try:
            if isinstance(key, list):
                key = tuple(key)
            return value[key]
        except Exception as error:
            raise EvalError(f"{type(error).__name__}: {error}") from None
    if isinstance(node, ast.Attribute):
        value = _ev(node.value, env)
        if isinstance(value, VizObj) and node.attr in value:
            return value[node.attr]
        raise EvalError(f".{node.attr} is not an attribute of this value")
    if isinstance(node, (ast.List, ast.Tuple)):
        return [_ev(x, env) for x in node.elts]
    if isinstance(node, ast.Call):
        name = node.func.id
        args = [_ev(a, env) for a in node.args]
        try:
            if name == "join":
                if len(args) not in (1, 2):
                    raise EvalError("join takes a list and, if wanted, a separator")
                sep = ", " if len(args) == 1 else args[1]
                if not isinstance(sep, str):
                    raise EvalError("join's separator is not text")
                if isinstance(args[0], str):
                    return args[0]
                return sep.join(fmt(x) for x in _items(args[0]))
            if name == "list":
                if len(args) != 1:
                    raise EvalError("list takes one value")
                return list(_items(args[0]))
            if name == "len":
                return len(args[0])
            if name == "abs":
                return abs(args[0])
            if name == "sum":
                return sum(args[0]) if len(args) == 1 else sum(args)
            if name == "min":
                return min(args[0]) if len(args) == 1 else min(args)
            if name == "max":
                return max(args[0]) if len(args) == 1 else max(args)
        except EvalError:
            raise
        except Exception as error:
            raise EvalError(f"{type(error).__name__}: {error}") from None
    raise EvalError(f"{type(node).__name__} is not allowed")


def _items(value):
    if isinstance(value, dict):
        return list(value.keys())
    if isinstance(value, (list, tuple, str)):
        return list(value)
    raise EvalError("not a list")


# ---------------------------------------------------------------- copies and text


def _sort_key(value):
    if isinstance(value, bool):
        return (0, int(value), "")
    if isinstance(value, (int, float)):
        return (0, value, "")
    if isinstance(value, str):
        return (1, 0, value)
    return (2, 0, repr(value))


class _Copier:
    """A plain, bounded copy of a value (F2 section 3.3 step 3), cycle-safe."""

    def __init__(self):
        self.nodes = 0
        self.ids = {}
        self.cut = []

    def copy(self, value, depth=0, name=""):
        self.nodes += 1
        if self.nodes > MAX_NODES:
            self.cut.append(f"{name} is too big to copy whole")
            return "…"
        if value is None or isinstance(value, (bool, int, float)):
            return value
        if isinstance(value, str):
            if len(value) > MAX_STR:
                self.cut.append(f"{name}: a text of {len(value)} characters is cut to {MAX_STR}")
                return value[:MAX_STR]
            return value
        if isinstance(value, (bytes, bytearray)):
            return [b for b in bytes(value[:MAX_LIST])]
        if depth >= MAX_DEPTH:
            return "…"
        cap = MAX_TOP_LIST if depth == 0 else MAX_LIST
        if isinstance(value, (list, tuple)) or type(value).__name__ == "deque":
            items = list(value)
            if len(items) > cap:
                self.cut.append(f"{name} has {len(items)} items; the first {cap} are kept")
                items = items[:cap]
            out = [self.copy(x, depth + 1, name) for x in items]
            return tuple(out) if isinstance(value, tuple) else out
        if isinstance(value, (set, frozenset)):
            items = sorted(value, key=_sort_key)
            if len(items) > cap:
                self.cut.append(f"{name} has {len(items)} items; the first {cap} are kept")
                items = items[:cap]
            return [self.copy(x, depth + 1, name) for x in items]
        if isinstance(value, dict):
            pairs = list(value.items())
            keys = MAX_TOP_DICT if depth == 0 else MAX_DICT
            if len(pairs) > keys:
                self.cut.append(f"{name} has {len(pairs)} keys; the first {keys} are kept")
                pairs = pairs[:keys]
            out = {}
            for k, v in pairs:
                key = self.copy(k, depth + 1, name)
                if isinstance(key, list):
                    key = tuple(key)
                try:
                    hash(key)
                except TypeError:
                    key = fmt(key)
                out[key] = self.copy(v, depth + 1, name)
            return out
        if callable(value) or type(value).__name__ in ("module", "type", "generator", "TextIOWrapper", "BufferedReader"):
            return f"<{type(value).__name__}>"
        attrs = getattr(value, "__dict__", None)
        slots = getattr(type(value), "__slots__", ())
        if attrs is None and not slots:
            return fmt(value)[:MAX_STR]
        key = id(value)
        if key in self.ids:
            return f"#{self.ids[key]}"
        self.ids[key] = f"o{len(self.ids) + 1}"
        out = VizObj()
        names = [n for n in (list(attrs.keys()) if attrs is not None else []) + [s for s in ([slots] if isinstance(slots, str) else list(slots))] if not n.startswith("_")]
        for n in names[:MAX_DICT]:
            if n in out:
                continue
            try:
                out[n] = self.copy(getattr(value, n), depth + 1, f"{name}.{n}")
            except AttributeError:
                continue
        return out


def fmt(value):
    """A value as a caption shows it: the same words the drawing shows."""
    if value is None:
        return "—"
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, int):
        return str(value)
    if isinstance(value, float):
        if math.isnan(value) or math.isinf(value):
            return str(value)
        return f"{value:.6g}"
    if isinstance(value, str):
        return value
    if isinstance(value, VizObj):
        return "(" + ", ".join(f"{k}: {_inner(v)}" for k, v in value.items()) + ")"
    if isinstance(value, dict):
        return "(" + ", ".join(f"{_inner(k)}: {_inner(v)}" for k, v in value.items()) + ")"
    if isinstance(value, (list, tuple)):
        return "[" + ", ".join(_inner(x) for x in value) + "]"
    return str(value)


def _inner(value):
    if isinstance(value, str):
        return "'" + value + "'"
    return fmt(value)


def clean_prose(text):
    """Caption words as the doc guard takes prose: no control character (a tab too), backtick, [[ or ](."""
    text = PROSE_CONTROL.sub(" ", text).replace("`", "'").replace("](", "] (")
    while "[[" in text:
        text = text.replace("[[", "[ [")
    return text


def clean_data(text, cap):
    text = text.replace("\n", "\\n").replace("\r", "\\r")
    text = CONTROL.sub(lambda m: f"\\x{ord(m.group(0)):02x}", text)
    return text if len(text) <= cap else text[: cap - 1] + "…"


def jv(value):
    """A value for a drawn cell: JSON-safe (F2 section 3.2.3: big ints as text)."""
    if value is None or isinstance(value, bool):
        return value
    if isinstance(value, int):
        return value if -SAFE_INT <= value <= SAFE_INT else str(value)
    if isinstance(value, float):
        if math.isnan(value) or math.isinf(value):
            return str(value)
        return float(f"{value:.6g}")
    if isinstance(value, str):
        return clean_data(value, MAX_STR)
    return clean_data(fmt(value), MAX_STR)


# ---------------------------------------------------------------- templates


def holes(template, where):
    """A caption template's parts: literal text and {expression} holes; {{ and }} are braces."""
    parts = []
    text = []
    i = 0
    while i < len(template):
        c = template[i]
        if c == "{" and template.startswith("{{", i):
            text.append("{")
            i += 2
            continue
        if c == "}" and template.startswith("}}", i):
            text.append("}")
            i += 2
            continue
        if c == "}":
            raise SpecError(f"{where}: a lone }} in the caption; write }}}} for a brace")
        if c == "{":
            end = template.find("}", i + 1)
            if end < 0:
                raise SpecError(f"{where}: a {{ with no }} in the caption")
            if text:
                parts.append(("text", "".join(text)))
                text = []
            parts.append(("expr", template[i + 1 : end]))
            i = end + 1
            continue
        text.append(c)
        i += 1
    if text:
        parts.append(("text", "".join(text)))
    return parts


class Template:
    def __init__(self, template, where, used):
        if not isinstance(template, str) or template.strip() == "":
            raise SpecError(f"{where}: no caption")
        self.parts = []
        self.exprs = []
        self.names = set()
        for kind, value in holes(template, where):
            if kind == "text":
                self.parts.append((kind, value))
            else:
                tree = compile_expr(value, where, self.names)
                self.parts.append((kind, tree))
                self.exprs.append(ast.dump(tree))
        used.update(self.names)

    def fill(self, env):
        out = []
        for kind, value in self.parts:
            if kind == "text":
                out.append(value)
            else:
                shown = fmt(evaluate(value, env))
                if len(shown) > MAX_HOLE:
                    shown = shown[: MAX_HOLE - 1] + "…"
                out.append(shown)
        return clean_prose("".join(out))


# ---------------------------------------------------------------- the spec


class Spec:
    def __init__(self, spec, hg):
        if not isinstance(spec, dict):
            raise SpecError("data: not an object")
        watch = spec.get("watch")
        if not isinstance(watch, list) or not 1 <= len(watch) <= 12:
            raise SpecError("watch: 1 to 12 names")
        for name in watch:
            if not isinstance(name, str) or not WATCH_NAME.match(name) or (name.startswith("__") and name.endswith("__")):
                raise SpecError(f"watch: {name!r} is not a variable name")
        self.warnings = []
        declared = list(dict.fromkeys(watch))
        # Every variable an expression or a vars layer reads: one the author used but left out of watch is read all
        # the same (a warning), so the frames never miss a value only because the list was short.
        names = set()
        steps = spec.get("steps")
        if not isinstance(steps, dict) or not 1 <= len(steps) <= 12:
            raise SpecError("steps: 1 to 12 steps")
        hg_steps = (hg or {}).get("steps") or {}
        self.steps = {}
        for sid, step in steps.items():
            if not STEP_ID.match(sid):
                raise SpecError(f"steps: {sid!r} is not a step id (a-z, 0-9, - and _, up to 30)")
            if not isinstance(step, dict):
                raise SpecError(f"step {sid}: not an object")
            for key in step:
                if key not in ("caption", "focus", "compare", "when"):
                    raise SpecError(f"step {sid}: {key} is not known")
            en = Template(step.get("caption"), f"step {sid} caption", names)
            hi = None
            hg_step = hg_steps.get(sid) if isinstance(hg_steps, dict) else None
            if isinstance(hg_step, dict) and isinstance(hg_step.get("caption"), str) and hg_step["caption"].strip() != "":
                hi = Template(hg_step["caption"], f"step {sid} hi-Latn caption", names)
                if sorted(hi.exprs) != sorted(en.exprs):
                    raise SpecError(f"step {sid}: the hi-Latn caption fills other values than the English one (the same {{…}} in both)")
            focus = self._place(step.get("focus"), f"step {sid} focus", names, needs_at=False)
            compare = step.get("compare", [])
            if not isinstance(compare, list) or len(compare) > 3:
                raise SpecError(f"step {sid}: compare is a list of at most 3")
            compare = [self._place(c, f"step {sid} compare", names, needs_at=True) for c in compare]
            when = None if step.get("when") is None else compile_expr(step["when"], f"step {sid} when", names)
            needs = sorted(en.names | (hi.names if hi is not None else set()))
            self.steps[sid] = {"en": en, "hi": hi, "focus": focus, "compare": compare, "when": when, "needs": needs}
        end = spec.get("end")
        self.end = None
        if end is not None:
            if not isinstance(end, dict) or set(end) - {"caption"}:
                raise SpecError("end: an object with a caption")
            en = Template(end.get("caption"), "end caption", names)
            hi = None
            hg_end = (hg or {}).get("end")
            if isinstance(hg_end, dict) and isinstance(hg_end.get("caption"), str) and hg_end["caption"].strip() != "":
                hi = Template(hg_end["caption"], "end hi-Latn caption", names)
                if sorted(hi.exprs) != sorted(en.exprs):
                    raise SpecError("end: the hi-Latn caption fills other values than the English one (the same {…} in both)")
            self.end = {"en": en, "hi": hi}
        view = spec.get("view")
        if not isinstance(view, list) or not 1 <= len(view) <= 8:
            raise SpecError("view: 1 to 8 layers")
        self.view = []
        seen = set()
        for k, layer in enumerate(view):
            where = f"view[{k}]"
            if not isinstance(layer, dict):
                raise SpecError(f"{where}: not an object")
            lid = layer.get("id")
            kind = layer.get("layer")
            if not isinstance(lid, str) or not LAYER_ID.match(lid):
                raise SpecError(f"{where}: the id {lid!r} is not an id")
            if lid in seen:
                raise SpecError(f"{where}: the id {lid} is used twice")
            seen.add(lid)
            if kind not in LAYERS:
                raise SpecError(f"view {lid}: {kind!r} is not a layer a trace can draw ({', '.join(sorted(LAYERS))})")
            for key in layer:
                if key not in LAYERS[kind]:
                    raise SpecError(f"view {lid}: {key} is not known for a {kind} layer")
            entry = {"id": lid, "layer": kind}
            if kind in ("array", "stack", "queue", "map", "grid", "tree"):
                entry["value"] = compile_expr(layer.get("value"), f"view {lid} value", names)
            if kind == "vars":
                vs = layer.get("names")
                if not isinstance(vs, list) or not 1 <= len(vs) <= 12:
                    raise SpecError(f"view {lid}: names is a list of 1 to 12 watched names")
                for n in vs:
                    if not isinstance(n, str) or not WATCH_NAME.match(n) or n.startswith("_"):
                        raise SpecError(f"view {lid}: {n!r} is not a variable name")
                    names.add(n)
                entry["names"] = list(dict.fromkeys(vs))
            if kind == "array":
                base = layer.get("index_base", 0)
                if base not in (0, 1):
                    raise SpecError(f"view {lid}: index_base is 0 or 1")
                entry["base"] = base
                pointers = layer.get("pointers", [])
                if not isinstance(pointers, list) or len(pointers) > 8:
                    raise SpecError(f"view {lid}: pointers is a list of at most 8")
                entry["pointers"] = []
                for p in pointers:
                    if not isinstance(p, dict) or set(p) - {"name", "at", "tone", "steps"}:
                        raise SpecError(f"view {lid}: a pointer is {{name, at, tone, steps}}")
                    if not isinstance(p.get("name"), str) or not 1 <= len(p["name"]) <= 40:
                        raise SpecError(f"view {lid}: a pointer needs a name")
                    tone = p.get("tone", "pen")
                    if tone not in TONES:
                        self.warnings.append(f"view {lid}: pointer {p['name']}: the tone {tone!r} is not one of {', '.join(sorted(TONES))}; drawn as pen")
                        tone = "pen"
                    only = p.get("steps")
                    if only is not None and (not isinstance(only, list) or any(s not in steps for s in only)):
                        raise SpecError(f"view {lid}: pointer {p['name']}: steps names a step that does not exist")
                    entry["pointers"].append({"name": p["name"], "at": compile_expr(p.get("at"), f"view {lid} pointer {p['name']}", names), "tone": tone, "steps": only})
            if kind == "map":
                sort = layer.get("sort")
                if sort not in (None, "key"):
                    raise SpecError(f"view {lid}: sort is \"key\"")
                entry["sort"] = sort
            if kind == "tree":
                src = layer.get("from")
                if src not in ("heap", "parents"):
                    raise SpecError(f"view {lid}: a traced tree is drawn from \"heap\" or \"parents\"")
                entry["from"] = src
            if kind == "text":
                label = layer.get("label")
                if not isinstance(label, str) or label.strip() == "":
                    raise SpecError(f"view {lid}: a text layer shows its label; it has none")
                entry["label_text"] = clean_prose(label)
            self.view.append(entry)
        extra = sorted(names - set(declared))
        self.watch = declared + extra
        self.warnings.extend(f"{n} is read but not in watch; add it to watch" for n in extra)
        ids = {v["id"] for v in self.view}
        for sid, step in self.steps.items():
            for place in [step["focus"]] + step["compare"]:
                if place is not None and place["layer"] not in ids:
                    self.warnings.append(f"step {sid}: {place['layer']} is not a layer of the view; nothing is highlighted there")
            if step["focus"] is not None and step["focus"]["layer"] not in ids:
                step["focus"] = None
            step["compare"] = [c for c in step["compare"] if c["layer"] in ids]
        # A frames@1 doc has no highlight for a variable or a text layer: the player marks a variable when its value
        # changes, and shows the lines a frame printed in an output layer. A focus or compare on a vars or text layer
        # draws nothing, so the author is told which steps lose it.
        kinds = {v["id"]: v["layer"] for v in self.view}
        undrawn = {}
        for sid, step in self.steps.items():
            for place in [step["focus"]] + step["compare"]:
                if place is not None and kinds[place["layer"]] in ("vars", "text") and sid not in undrawn.setdefault(place["layer"], []):
                    undrawn[place["layer"]].append(sid)
        for lid, sids in undrawn.items():
            said = "a variable is marked only when its value changes" if kinds[lid] == "vars" else "a text layer has nothing to mark"
            self.warnings.append(f"{'step' if len(sids) == 1 else 'steps'} {', '.join(sids)}: the focus on {lid} ({kinds[lid]} layer) is not drawn; {said}: point it at a cell of an array, map, grid or tree, or leave it out")
        frames = spec.get("frames", {})
        if not isinstance(frames, dict) or set(frames) - {"min", "max", "sample"}:
            raise SpecError("frames: {min, max, sample}")
        lo = frames.get("min", 5)
        hi_ = frames.get("max", 12)
        if not isinstance(lo, int) or not isinstance(hi_, int) or not 1 <= lo <= hi_ <= 20:
            raise SpecError("frames: 1 <= min <= max <= 20")
        sample = frames.get("sample", "spread")
        if sample not in ("spread", "first"):
            raise SpecError("frames: sample is spread or first")
        self.min = lo
        self.max = hi_
        self.sample = sample

    @staticmethod
    def _place(place, where, names, needs_at):
        if place is None:
            return None
        if not isinstance(place, dict) or set(place) - {"layer", "at"}:
            raise SpecError(f"{where}: {{layer, at}}")
        if not isinstance(place.get("layer"), str):
            raise SpecError(f"{where}: names no layer")
        if place.get("at") is None:
            if needs_at:
                raise SpecError(f"{where}: needs at")
            return {"layer": place["layer"], "at": None}
        return {"layer": place["layer"], "at": compile_expr(place["at"], where, names)}


# ---------------------------------------------------------------- markers


def find_markers(src, steps):
    """`# viz: <step>` comments by line (F2 section 3.3 step 1); every problem named."""
    errors = []
    marks = {}
    comment_lines = set()
    code_lines = set()
    try:
        tokens = list(tokenize.generate_tokens(io.StringIO(src).readline))
    except (tokenize.TokenError, SyntaxError, IndentationError) as error:
        return {}, [f"the Python reference cannot be read: {error}"]
    for tok in tokens:
        line = tok.start[0]
        if tok.type == tokenize.COMMENT:
            if LOOSE_MARKER.search(tok.string) is None:
                continue
            comment_lines.add(line)
            m = MARKER.search(tok.string)
            if m is None:
                errors.append(f"line {line}: {tok.string.strip()!r} is not a marker; write # viz: <step>")
                continue
            sid = m.group(1)
            if line not in code_lines:
                errors.append(f"line {line}: the marker # viz: {sid} is on a line with no code; put it at the end of the line it shows")
                continue
            if sid not in steps:
                errors.append(f"line {line}: # viz: {sid} has no step {sid} in the visual")
                continue
            marks[line] = sid
        elif tok.type not in (tokenize.NL, tokenize.NEWLINE, tokenize.INDENT, tokenize.DEDENT, tokenize.ENDMARKER, tokenize.ENCODING):
            for at in range(tok.start[0], tok.end[0] + 1):
                code_lines.add(at)
    for number, text in enumerate(src.split("\n"), start=1):
        if LINE_MARKER.search(text) and number not in comment_lines:
            errors.append(f"line {number}: a viz marker inside a string; markers are comments")
    for sid in steps:
        at = sorted(line for line, s in marks.items() if s == sid)
        if not at:
            errors.append(f"step {sid} has no # viz: {sid} in the Python reference")
        elif len(at) > 1:
            errors.append(f"step {sid} is marked on lines {', '.join(map(str, at))} of the Python reference; a frame shows one line a step: give each line a step of its own")
    return marks, errors


# ---------------------------------------------------------------- the run


class Tracer:
    """sys.settrace on the reference's own code (F2 section 3.3 step 3): a marked line is snapped at its frame's next
    line or return, so a frame shows the line's effect."""

    def __init__(self, spec, marks, codes, stdout_buffer):
        self.spec = spec
        self.marks = marks
        self.codes = codes
        self.buffer = stdout_buffer
        self.pending = {}
        self.hits = []
        self.passes = 0
        self.nodes = 0
        self.stopped = False
        self.over = False
        self.errors = []
        self.cut = []

    def global_trace(self, frame, event, arg):
        if self.stopped or frame.f_code not in self.codes:
            return None
        return self.local_trace

    def local_trace(self, frame, event, arg):
        if self.stopped:
            return None
        if event == "line":
            pending = self.pending.get(frame)
            if pending is not None and pending[1] == frame.f_lineno and pending[2] == 0:
                # The marked line runs again before its frame moves on (a comprehension inlined in the frame, or a
                # loop written on one line): one hit, snapped once the frame leaves the line, on every Python. A hit
                # whose caption waited on other lines and comes back to its own line is the next marked line: it is
                # snapped as it stands below, never merged into a later pass.
                return self.local_trace
            self.pending.pop(frame, None)
            # A comprehension, generator expression or lambda on a marked line runs in a frame of its own, on the
            # same line: the line's effect is its enclosing statement's, so only that statement's frame marks it.
            sid = None if frame.f_code.co_name in INNER_CODE else self.marks.get(frame.f_lineno)
            if pending is not None:
                # A caption that reads a variable the next lines set waits for them: up to MAX_WAIT lines of the
                # same frame, never past the next marked line.
                waited = self.snap(frame, pending, final=sid is not None or pending[2] >= MAX_WAIT)
                if waited:
                    self.pending[frame] = (pending[0], pending[1], pending[2] + 1)
                if self.stopped:
                    return None
            if sid is not None:
                self.pending[frame] = (sid, frame.f_lineno, 0)
        elif event == "return":
            pending = self.pending.pop(frame, None)
            if pending is not None:
                self.snap(frame, pending, final=True)
        return self.local_trace

    def stop(self):
        self.stopped = True
        sys.settrace(None)
        threading.settrace(None)  # type: ignore[arg-type]
        self.pending.clear()

    def scopes(self, frame):
        """The frame's locals, then its callers' in the reference (nearest first), then the module's globals."""
        out = [frame.f_locals]
        at = frame.f_back
        while at is not None and len(out) < 64:
            if at.f_code in self.codes:
                out.append(at.f_locals)
            at = at.f_back
        out.append(frame.f_globals)
        return out

    def snap(self, frame, pending, final):
        """Records a hit; True when it should wait a line for a variable its caption reads."""
        sid, line, _ = pending
        step = self.spec.steps[sid]
        scopes = self.scopes(frame)
        if not final and any(not any(name in scope for scope in scopes) for name in step["needs"]):
            return True
        self.passes += 1
        if self.passes > MAX_PASSES:
            self.over = True
            self.stop()
            return False
        copier = _Copier()
        env = {}
        for name in self.spec.watch:
            for scope in scopes:
                if name in scope:
                    env[name] = copier.copy(scope[name], 0, name)
                    break
        for c in copier.cut:
            if c not in self.cut:
                self.cut.append(c)
        self.nodes += copier.nodes
        if self.nodes > MAX_RUN_NODES:
            self.errors.append({"step": sid, "hit": len(self.hits) + 1, "message": f"the watched variables hold over {MAX_RUN_NODES:,} values across the run: watch less, or trace a smaller sample"})
            self.stop()
            return False
        out_at = self.buffer.tell()
        if step["when"] is not None:
            try:
                if not evaluate(step["when"], with_output(env, self.buffer.getvalue()[:out_at])):
                    return False
            except EvalError as error:
                self.errors.append({"step": sid, "hit": len(self.hits) + 1, "message": f"when: {error}"})
                return False
        self.hits.append((sid, line, env, out_at))
        if len(self.hits) >= MAX_HITS:
            self.over = True
            self.stop()
        return False

    def final_env(self, globs):
        """The last hit's variables, with the module's globals as the program left them: what the end frame shows."""
        env = dict(self.hits[-1][2]) if self.hits else {}
        copier = _Copier()
        for name in self.spec.watch:
            if name in globs:
                env[name] = copier.copy(globs[name], 0, name)
        return env


def with_output(env, raw):
    text = raw.decode("utf-8", "replace")
    lines = text.split("\n")
    if lines and lines[-1] == "":
        lines.pop()
    merged = dict(env)
    merged["__viz_out__"] = lines
    merged["__viz_stdout__"] = text
    return merged


def run_reference(src, spec, marks):
    code = compile(src, "main.py", "exec")
    codes = set()
    todo = [code]
    while todo:
        c = todo.pop()
        codes.add(c)
        todo.extend(x for x in c.co_consts if hasattr(x, "co_code"))
    raw = io.BytesIO()
    captured = io.TextIOWrapper(raw, encoding="utf-8", newline="\n", write_through=True)
    tracer = Tracer(spec, marks, codes, raw)
    real = sys.stdout
    problem = None
    globs = {"__name__": "__main__", "__file__": "main.py", "__builtins__": __builtins__, "__doc__": None, "__package__": None, "__spec__": None}
    sys.stdout = captured
    threading.settrace(tracer.global_trace)
    sys.settrace(tracer.global_trace)
    try:
        exec(code, globs)
        for thread in threading.enumerate():
            if thread is not threading.current_thread() and not thread.daemon:
                thread.join()
    except SystemExit as stop:
        if stop.code not in (None, 0):
            problem = f"the reference exited with code {stop.code}"
    except BaseException as error:  # the reference's own failure, reported with its last frame
        tb = error.__traceback__
        line = None
        while tb is not None:
            if tb.tb_frame.f_code in codes:
                line = tb.tb_lineno
            tb = tb.tb_next
        problem = f"the reference failed{'' if line is None else f' at line {line}'}: {type(error).__name__}: {error}"
    finally:
        sys.settrace(None)
        threading.settrace(None)  # type: ignore[arg-type]
        try:
            captured.flush()
        except Exception:
            pass
        sys.stdout = real
    return tracer, raw.getvalue(), problem, globs


# ---------------------------------------------------------------- frames


def kept_indexes(spec, hits, has_end):
    """The hits shown: all when they fit; else the `first` ones, or `spread` evenly (the first and the last always)
    with every step that ran on at least one frame where there is room."""
    room = spec.max - (1 if has_end else 0)
    n = len(hits)
    if room <= 0 or n == 0:
        return []
    if n <= room:
        return list(range(n))
    if spec.sample == "first":
        return list(range(room))
    if room == 1:
        return [n - 1]
    return cover_steps(hits, sorted({round(i * (n - 1) / (room - 1)) for i in range(room)}))


def cover_steps(hits, kept):
    """Even spacing alone can drop a step that ran once or twice (the one `better` of a run, the pair found among 272
    candidates): the moment the dry run is for. Each step with no frame takes the place of a kept hit of the step
    shown most, nearest to one of its own hits; never the first or the last frame, never a step's only frame."""
    n = len(hits)
    kept = list(kept)
    count = {}
    for k in kept:
        count[hits[k][0]] = count.get(hits[k][0], 0) + 1
    where = {}
    for i, hit in enumerate(hits):
        where.setdefault(hit[0], []).append(i)
    for sid, at in where.items():
        if sid in count:
            continue
        best = None
        for j, k in enumerate(kept):
            other = hits[k][0]
            if k == 0 or k == n - 1 or count[other] < 2:
                continue
            h = min(at, key=lambda i: (abs(i - k), i))
            score = (-count[other], abs(h - k), k)
            if best is None or score < best[0]:
                best = (score, j, h)
        if best is None:
            continue
        _, j, h = best
        count[hits[kept[j]][0]] -= 1
        count[sid] = 1
        kept[j] = h
    return sorted(kept)


def as_index(value):
    if isinstance(value, bool) or not isinstance(value, int):
        return None
    return value


def layer_state(layer, env, raw, step, sid, warn):
    """One layer's state at one frame, as packages/core/src/visual.ts reads it."""
    kind = layer["layer"]
    focus = step["focus"] if step is not None else None
    marks = []
    if step is not None:
        if focus is not None and focus["layer"] == layer["id"] and focus["at"] is not None:
            marks.append(("active", focus["at"]))
        for c in step["compare"]:
            if c["layer"] == layer["id"]:
                marks.append(("compare", c["at"]))

    def at_of(tree, what):
        try:
            return evaluate(tree, env)
        except Unbound:
            return None
        except EvalError as error:
            warn(f"{what} at step {sid}: {error}")
            return None

    def value():
        try:
            return evaluate(layer["value"], env)
        except Unbound:
            return None
        except EvalError as error:
            warn(f"view {layer['id']} at step {sid}: {error}")
            return None

    if kind == "vars":
        return {"t": "vars", "vars": [{"name": n, "v": jv(env[n])} for n in layer["names"] if n in env]}
    if kind == "output":
        text = raw.decode("utf-8", "replace")
        lines = text.split("\n")
        if lines and lines[-1] == "":
            lines.pop()
        return {"t": "output", "lines": [clean_line(x) for x in lines[-MAX_LINES:]]}
    if kind == "text":
        return {"t": "text", "text": {"en": layer.get("label_text", "")}}
    v = value()
    if kind in ("array", "stack", "queue"):
        if v is None:
            seq = []
        elif isinstance(v, str):
            seq = list(v)
        elif isinstance(v, (list, tuple)):
            seq = list(v)
        elif isinstance(v, dict):
            seq = list(v.values())
        else:
            warn(f"view {layer['id']} at step {sid}: {fmt(v)[:40]} is not a list")
            seq = []
        if len(seq) > MAX_CELLS:
            warn(f"view {layer['id']}: {len(seq)} cells; the first {MAX_CELLS} are drawn")
            seq = seq[:MAX_CELLS]
        cells = [{"v": jv(x)} for x in seq]
        for state, tree in reversed(marks):
            k = as_index(at_of(tree, f"{state} on {layer['id']}"))
            if k is not None and 0 <= k < len(cells):
                cells[k]["s"] = state
        if kind != "array":
            return {"t": kind, "items": cells}
        out = {"t": "array", "cells": cells}
        if layer.get("base", 0) == 1:
            out["base"] = 1
        pointers = []
        for p in layer.get("pointers", []):
            if p["steps"] is not None and sid not in p["steps"]:
                continue
            k = as_index(at_of(p["at"], f"pointer {p['name']}"))
            if k is None or k < -1 or k > 1000:
                continue
            pointers.append({"name": p["name"], "at": k, "tone": p["tone"]})
        if pointers:
            out["pointers"] = pointers
        return out
    if kind == "map":
        if v is None:
            pairs = []
        elif isinstance(v, dict):
            pairs = list(v.items())
        elif isinstance(v, (list, tuple)) and all(isinstance(x, (list, tuple)) and len(x) == 2 for x in v):
            pairs = [(x[0], x[1]) for x in v]
        else:
            warn(f"view {layer['id']} at step {sid}: {fmt(v)[:40]} is not a dict")
            pairs = []
        if layer.get("sort") == "key":
            pairs.sort(key=lambda kv: _sort_key(kv[0]))
        pairs = pairs[:MAX_CELLS]
        entries = [{"k": jv(k), "v": jv(x)} for k, x in pairs]
        keys = [k for k, _ in pairs]
        for state, tree in reversed(marks):
            key = at_of(tree, f"{state} on {layer['id']}")
            if key is None:
                continue
            if isinstance(key, list):
                key = tuple(key)
            for k, e in zip(keys, entries):
                if k == key:
                    e["s"] = state
        return {"t": "map", "entries": entries}
    if kind == "grid":
        rows = []
        if v is not None:
            if not isinstance(v, (list, tuple)):
                warn(f"view {layer['id']} at step {sid}: {fmt(v)[:40]} is not a list of rows")
            else:
                for row in list(v)[:MAX_GRID]:
                    cells = list(row) if isinstance(row, (list, tuple, str)) else [row]
                    rows.append([{"v": jv(x)} for x in cells[:MAX_GRID]])
                if len(v) > MAX_GRID or any(isinstance(r, (list, tuple, str)) and len(r) > MAX_GRID for r in v):
                    warn(f"view {layer['id']}: the grid is cut to {MAX_GRID} by {MAX_GRID}")
        for state, tree in reversed(marks):
            rc = at_of(tree, f"{state} on {layer['id']}")
            if isinstance(rc, (list, tuple)) and len(rc) == 2:
                r, c = as_index(rc[0]), as_index(rc[1])
                if r is not None and c is not None and 0 <= r < len(rows) and 0 <= c < len(rows[r]):
                    rows[r][c]["s"] = state
        return {"t": "grid", "rows": rows}
    if kind == "tree":
        seq = list(v) if isinstance(v, (list, tuple)) else []
        seq = seq[: MAX_CELLS // 2]
        nodes = [{"id": f"n{i}", "v": jv(x)} for i, x in enumerate(seq)]
        edges = []
        if layer["from"] == "heap":
            edges = [{"a": f"n{(i - 1) // 2}", "b": f"n{i}"} for i in range(1, len(seq))]
        else:
            for i, p in enumerate(seq):
                p = as_index(p)
                if p is not None and 0 <= p < len(seq) and p != i:
                    edges.append({"a": f"n{p}", "b": f"n{i}"})
            nodes = [{"id": f"n{i}", "v": i} for i in range(len(seq))]
        for state, tree in reversed(marks):
            k = as_index(at_of(tree, f"{state} on {layer['id']}"))
            if k is not None and 0 <= k < len(nodes):
                nodes[k]["s"] = state
        return {"t": "tree", "nodes": nodes, "edges": edges}
    return None


def clean_line(text):
    text = text.replace("\r", "")
    text = re.sub(r"[\x00-\x08\x0a-\x1f\x7f]", " ", text)
    return text if len(text) <= MAX_LINE else text[: MAX_LINE - 1] + "…"


def build_frames(spec, tracer, raw, end_env):
    errors = []
    warnings = list(tracer.cut)
    seen_warnings = set(warnings)

    def warn(message):
        if message not in seen_warnings and len(warnings) < 40:
            seen_warnings.add(message)
            warnings.append(message)

    hits = tracer.hits
    keep = kept_indexes(spec, hits, spec.end is not None)
    if len(hits) > len(keep) and keep:
        warn(f"kept {len(keep)} of {len(hits)} steps")
        ran = {}
        for hit in hits:
            ran[hit[0]] = ran.get(hit[0], 0) + 1
        shown = {hits[k][0] for k in keep}
        for sid, times in ran.items():
            if sid not in shown:
                warn(f"step {sid} ran {times} time{'' if times == 1 else 's'} and no frame shows it: raise frames.max, or skip other hits with when")
    frames = []
    previous = {}

    def caption(templates, env, label, hit):
        out = {}
        for lang, key in (("en", "en"), ("hi-Latn", "hi")):
            template = templates[key]
            if template is None:
                continue
            try:
                text = template.fill(env)
            except EvalError as error:
                errors.append({"step": label, "hit": hit, "message": f"the {lang} caption: {error}"})
                return None
            if len(text) > MAX_CAPTION:
                errors.append({"step": label, "hit": hit, "message": f"the {lang} caption is {len(text)} characters once filled; at most {MAX_CAPTION}"})
                return None
            out[lang] = text
        return out

    def states(env, out_raw, step, sid):
        result = {}
        for layer in spec.view:
            st = layer_state(layer, env, out_raw, step, sid, warn)
            if st is not None:
                result[layer["id"]] = st
        vars_now = {}
        for layer in spec.view:
            if layer["layer"] == "vars":
                st = result[layer["id"]]
                for entry in st["vars"]:
                    key = (layer["id"], entry["name"])
                    entry["changed"] = key in previous and previous[key] != entry["v"]
                    vars_now[key] = entry["v"]
        previous.clear()
        previous.update(vars_now)
        return result

    for k in keep:
        sid, line, env, out_at = hits[k]
        out_raw = raw[:out_at]
        full = with_output(env, out_raw)
        text = caption(spec.steps[sid], full, sid, k + 1)
        if text is None:
            continue
        frames.append({"step": sid, "line": line, "hit": k + 1, "caption": text, "state": states(full, out_raw, spec.steps[sid], sid)})
    if spec.end is not None:
        full = with_output(end_env, raw)
        text = caption(spec.end, full, "end", len(hits))
        if text is not None:
            frames.append({"step": "end", "caption": text, "done": True, "state": states(full, raw, None, "end")})
    elif frames:
        frames[-1]["done"] = True
    return frames, errors, warnings


def _snapshot_bytes(frame):
    return len(json.dumps(frame["state"], ensure_ascii=False, separators=(",", ":")))


def trace(payload, stdout_write):
    nonce = payload.get("nonce", "")
    reply = {"harness": f"{HARNESS}@{VERSION}", "ok": False, "stdout": "", "hits": 0, "kept": 0, "markers": {}, "frames": [], "errors": [], "warnings": []}
    try:
        spec = Spec(payload.get("spec"), payload.get("hg"))
    except SpecError as error:
        reply["errors"].append({"message": str(error)})
        return finish(nonce, reply, stdout_write)
    src = payload.get("src")
    if not isinstance(src, str) or src.strip() == "":
        reply["errors"].append({"message": "no Python reference"})
        return finish(nonce, reply, stdout_write)
    reply["warnings"].extend(spec.warnings)
    marks, problems = find_markers(src, spec.steps)
    reply["markers"] = {sid: sorted(line for line, s in marks.items() if s == sid) for sid in spec.steps}
    if problems:
        reply["errors"].extend({"message": p} for p in problems)
        return finish(nonce, reply, stdout_write)
    tracer, raw, problem, globs = run_reference(src, spec, marks)
    reply["stdout"] = raw.decode("utf-8", "replace")
    reply["hits"] = len(tracer.hits)
    reply["errors"].extend(tracer.errors)
    if problem is not None:
        reply["errors"].append({"message": problem})
    if tracer.over:
        reply["warnings"].append(f"stopped watching after {len(tracer.hits)} steps ({MAX_HITS} at most); the program ran on to its end")
    if not tracer.hits:
        reply["errors"].append({"message": "no marked line ran on this input: trace a sample that reaches the marked lines"})
    frames, errors, warnings = build_frames(spec, tracer, raw, tracer.final_env(globs))
    reply["errors"].extend(errors)
    reply["warnings"].extend(warnings)
    for k, frame in enumerate(frames):
        size = _snapshot_bytes(frame)
        if size > MAX_SNAPSHOT:
            reply["errors"].append({"step": frame["step"], "hit": frame.get("hit"), "message": f"frame {k + 1} holds {size} bytes of state, more than {MAX_SNAPSHOT}: watch less, or trace a smaller sample"})
    reply["frames"] = frames
    reply["kept"] = len([f for f in frames if f["step"] != "end"])
    count = len(frames)
    if tracer.hits and count < spec.min:
        reply["errors"].append({"message": f"the run gave {count} frames; the visual asks at least {spec.min} (mark more steps, trace a longer sample, or lower frames.min)"})
    reply["ok"] = not reply["errors"]
    return finish(nonce, reply, stdout_write)


def finish(nonce, reply, stdout_write):
    text = json.dumps(reply, ensure_ascii=False, separators=(",", ":"))
    if len(text.encode("utf-8")) > MAX_REPLY:
        small = {"harness": reply["harness"], "ok": False, "stdout": "", "hits": reply["hits"], "kept": 0, "markers": reply["markers"], "frames": [], "warnings": [], "errors": [{"message": f"the dry run is over {MAX_REPLY // 1024} KB: watch less, or trace a smaller sample"}]}
        text = json.dumps(small, ensure_ascii=False, separators=(",", ":"))
    stdout_write(f"\nVIZ {nonce} {text}\n")
    return reply


def _viz_run(encoded):
    payload = json.loads(base64.b64decode(encoded).decode("utf-8"))
    real = sys.stdout
    sys.setrecursionlimit(max(sys.getrecursionlimit(), 10_000))

    def write(text):
        real.write(text)
        real.flush()

    trace(payload, write)


if __name__ == "__main__" and len(sys.argv) > 1 and sys.argv[1] == "--payload":
    # An author's run: python3 viz_harness.py --payload payload.json < sample.txt
    with open(sys.argv[2], encoding="utf-8") as handle:
        _viz_run(base64.b64encode(handle.read().encode("utf-8")).decode("ascii"))
