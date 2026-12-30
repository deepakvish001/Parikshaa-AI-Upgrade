# A lab (`parikshaa.content/lab@1`)

A real table and 4 to 20 activities on it, done in a notebook that runs Python in the learner's browser. Plan: [../learn/DATA-LABS.md](../learn/DATA-LABS.md).
Three whole ones, always valid: [mandi-prices](../../content/labs/mandi-prices) (finding rows), [tiffin-orders](../../content/labs/tiffin-orders) (cleaning) and [city-cycles](../../content/labs/city-cycles) (two tables, SQL and then pandas). The words follow [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md): our own story, simple English, simple
Hinglish in Latin script. Never open another site's lab, and take no table from one.

**The browser is for the learner, the judge for us.** A variable is checked on the code judge: the learner's cells down to the activity's run there on their table and on a **second one** they are never shown, and
what they made is held against ours outside the judge.

## Folder

```
content/labs/manifest.json
content/labs/<slug without lab->/item.json
        <table>.csv     the learner's
        other.csv       the second one: the same columns, other rows
docs/content/tools/lab_<name>.py     makes both tables, from a fixed seed
```

## item.json

| Field | |
|---|---|
| `slug`, `subject`, `level`, `minutes` | `lab-…`; `python`, `sql`, `numpy`, `pandas`, `charts`, `statistics` or `ml`; L0 to L4; 10 to 120, in fives |
| `summary`, `learn` | One line for the card, 160 letters at most; 2 to 5 things a learner can do after it |
| `data` | 1 to 4 files: `file`, `rows`, `columns` (each with `what` it holds), `note` (where it comes from, its licence), `content`, `other`. Together under 850 KB: 10 to 15 thousand short rows |
| `parts` | 1 to 8, each with `title`, `line` and the notebook's `cells`: ours (`id`, `source`; `first` runs by itself) or an activity's place (`{"activity": "onion"}`) |
| `activities` | In the order of the parts. All have `id`, `part`, `title`, `ask`, exactly 3 `hints`, `explain` (why it is right) |
| `kind: "variable"` | `name`, `starter`, `solution`, 2 or more `wrong`. `order: "any"`: the rows may stand in any order. `labels: true`: a Series' index is part of the answer. `tolerance`: how far a number may be, a millionth unless said |
| `kind: "number"` | `answer`, `tolerance`, `solution` (a cell whose last value is it), `nudge` |
| `kind: "choice"` | `options`, `correct` (from 0), `nudge`; and, where a cell can say it, `solution` with `gives` |
| `wrong` | A real mistake: `id`, `why`, `source`, and `caught`: `shown` on the learner's table, or `other`, right there and caught only on the second one. A lab has at least one `other` |
| `translations["hi-Latn"]` | `title`, `summary`, `learn`, and by their id or name the texts of `data`, `parts`, `activities`. Code, tables, names and numbers are never translated |

## What makes a good one

- **The second table is not a copy.** Give it one group more (a mandi, a city) and other counts, so an answer that names things by hand falls there.
- **One step an activity.** Each may use what the ones before it made: the check runs every cell above it, ours and the learner's.
- **Say the name.** The ask names the variable between backticks.
- **`order: "any"`** unless the order is what is asked.
- **`labels: true`** only where the ask makes the labels (one price for each month).
- **Nothing gives the answer away** before it is due: no hint is the whole answer, and no text says a number or an option that is asked for.
- **No library but** pandas and NumPy on the judge, and matplotlib in the browser. A chart cell does nothing on the judge, so a question on a chart is a choice.
- **SQL** runs on Python's own `sqlite3`, in the browser and on the judge, with nothing to download: the first cell puts the tables in `sqlite3.connect(":memory:")`, and an answer is `name = pd.read_sql("""…""", con)`. Give such an activity a starter with the quotes in it.
- **Backticks** are drawn as code in an `ask`, a hint, an `explain` and a `nudge`. A part's `line` is plain words.
- **Two pandas:** the judge has 3.1.2 (Python 3.11), the browser 3.0.2. Use nothing newer than the browser's. `packages/e2e/tests/learn-labs.spec.ts` runs our answers in the browser.

## To check one

```bash
npm run build
python3 docs/content/tools/lab_mandi.py                                  # its tables, again the same (each lab has its own)
node scripts/content-validate.mjs content/labs --unsafe-local            # the upload's own gates; needs pandas on this machine
node scripts/content-validate.mjs content/labs                           # the same in the judge's image (Docker)
```

The gates: our answers make every variable on both tables and pass, the notebook as it comes passes nothing, each wrong answer is caught where it says. CI runs every lab in the judge's image (`ci.yml`, docker).

To put it on staging: Actions → *Content import (VM)* → `stages: LABS`, `gates: full`; then the screen Labs in Learn settings.
