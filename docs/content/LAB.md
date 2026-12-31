# A lab (`parikshaa.content/lab@1`)

A real table and 4 to 20 activities on it, done in a notebook that runs Python in the learner's browser. Plan: [../learn/DATA-LABS.md](../learn/DATA-LABS.md).
Thirty whole ones, always valid; to start from: [mandi-prices](../../content/labs/mandi-prices) (finding rows), [tiffin-orders](../../content/labs/tiffin-orders) (cleaning) and [city-cycles](../../content/labs/city-cycles) (two tables, SQL and then pandas). The words follow [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md): our own story, simple English, simple
Hinglish in Latin script. Never open another site's lab, and take no table from one.

**The browser is for the learner, the judge for us.** A variable is checked on the code judge: the learner's cells down to the activity's run there on their table and on a **second one** they are never shown, and
what they made is held against ours outside the judge.

## Folder

```
content/labs/manifest.json
content/labs/<slug without lab->/item.json
        <table>.csv     the learner's
        other.csv       the second one: the same columns, other rows
        answers.csv     where a lab is scored: the right answers, one a line, no head; answers-other.csv for the second table
docs/content/tools/lab_<name>.py     makes both tables, from a fixed seed (lab_table.py writes them)
```

## item.json

| Field | |
|---|---|
| `slug`, `subject`, `level`, `minutes` | `lab-…`; `python`, `sql`, `numpy`, `pandas`, `charts`, `statistics` or `ml`; L0 to L4; 10 to 120, in fives. Not `lab-notebook` or `lab-tables`: those are pages |
| `track`, `skill` | Its place in the catalogue: one of `LAB_TRACKS` (`packages/core/src/lab.ts`), of the lab's own subject and level; and what of it this lab teaches, 3 to 40 letters. A new track is a line there, with its name in both languages; one that no lab is in is not shown |
| `summary`, `learn` | One line for the card, 160 letters at most; 2 to 5 things a learner can do after it |
| `data` | 1 to 4 files: `file`, `rows`, `columns` (each with `what` it holds), `note` (where it comes from, its licence), `content`, `other`. Together under 3 MB, and under 850 KB once packed (gzip, base64; the gates say): 15 thousand short rows go as they are, 40 thousand go packed. The learner downloads them whole |
| `parts` | 1 to 8, each with `title`, `line` and the notebook's `cells`: ours (`id`, `source`; `first` runs by itself) or an activity's place (`{"activity": "onion"}`) |
| `activities` | In the order of the parts. All have `id`, `part`, `title`, `ask`, exactly 3 `hints`, `explain` (why it is right) |
| `kind: "variable"` | `name`, `starter`, `solution`, 2 or more `wrong`. `order: "any"`: the rows may stand in any order. `labels: true`: a Series' index is part of the answer. `tolerance`: how far a number may be, a millionth unless said |
| `score` (on a variable) | The variable is a model's guesses, one a row of a table that has no answers: `metric` (`mae`, `rmse`, `accuracy`, `f1`, `auc`, `ap`), `bar`, and the right answers for both tables, `content` and `other`, one a line, in the rows' order. One in a lab, near its end |
| `kind: "number"` | `answer`, `tolerance`, `solution` (a cell whose last value is it), `nudge` |
| `kind: "choice"` | `options`, `correct` (from 0), `nudge`; and, where a cell can say it, `solution` with `gives` |
| `wrong` | A real mistake: `id`, `why`, `source`, and `caught`: `shown` on the learner's table, or `other`, right there and caught only on the second one. A lab has at least one `other` |
| `translations["hi-Latn"]` | `title`, `skill`, `summary`, `learn`, and by their id or name the texts of `data`, `parts`, `activities`. Code, tables, names and numbers are never translated |

## What makes a good one

- **The second table is not a copy.** Give it one group more (a mandi, a city) and other counts, so an answer that names things by hand falls there.
- **One step an activity.** Each may use what the ones before it made: the check runs every cell above it, ours and the learner's.
- **Say the name.** The ask names the variable between backticks.
- **`order: "any"`** unless the order is what is asked.
- **The ask leaves one answer.** Somebody solves the lab from its asks alone, two ways, before it is published; what they stumbled on in the first thirty: whether to round, whether empty rows count, a table or one column of it, whose "payment before", whether a limit itself is in, a word searched for that stood without quotes.
- **No wrong answer that is right by luck**, such as a window with no order: another machine's SQLite may keep the rows in another one.
- **`labels: true`** only where the ask makes the labels (one price for each month).
- **Nothing gives the answer away** before it is due: no hint is the whole answer, and no text says a number or an option that is asked for.
- **No library but** pandas, NumPy, SciPy and scikit-learn 1.8.0 on the judge and in the browser, and matplotlib in the browser alone. A chart cell does nothing on the judge, so a question on a chart is a choice.
- **SQL** runs on Python's own `sqlite3`, in the browser and on the judge, with nothing to download: the first cell puts the tables in `sqlite3.connect(":memory:")`, and an answer is `name = pd.read_sql("""…""", con)`. Give such an activity a starter with the quotes in it.
- **Backticks** are drawn as code in an `ask`, a hint, an `explain` and a `nudge`. A part's `line` is plain words.
- **NumPy:** an array of one or two dimensions can be checked (at most 200 columns); one of three cannot. Random numbers are ours, in a file or from a cell of ours with a fixed seed, so that everyone has the same.
- **scikit-learn:** the same version on both, so a tree with a `random_state` is the same tree. A notebook fetches it (19 MB) with the first cell that names `sklearn` or `scipy`: say so in no text, the page does. A check runs every cell above it, on both tables, in 10 seconds each on a slower machine than yours: keep all of a lab's cells together under 2.5 seconds on this one, so a forest of 60 trees on 2 thousand rows, not 500 on 10 thousand. Ask for what a model gives (guesses, an error), never for the model.
- **A score** is for guesses that many good models make differently. The bar is what our own answer passes with room to spare on both tables (a tenth or so), and what the usual shortcuts do not: one guess for all, the last step's model, a rule with numbers by hand (it passes the learner's table and falls on the second: `caught: "other"`). The second table's world differs a little (other prices, another share), so a model has to be fitted there, not carried over. Best scores make a board, without names; the learner's page shows our model only when they ask for it.
- **Two pandas:** the judge has 3.1.2 (Python 3.11), the browser 3.0.2. Use nothing newer than the browser's. `scripts/labs-in-browser.mjs` runs our answers on both; CI runs it for every lab.

## To check one

```bash
npm run build
python3 docs/content/tools/lab_mandi.py                                  # its tables, again the same (each lab has its own)
node scripts/content-validate.mjs content/labs --unsafe-local            # the upload's own gates; needs pandas on this machine
node scripts/content-validate.mjs content/labs                           # the same in the judge's image (Docker)
node scripts/labs-in-browser.mjs content/labs/mandi-prices               # our answers in the browser's own Python, held against the judge's
```

The gates: our answers make every variable on both tables and pass, the notebook as it comes passes nothing, each wrong answer is caught where it says. CI runs every lab in the judge's image (`ci.yml`, docker).

A lab whose words, track or skill changed gets the next `version`: an import skips a version it has.

To put it on staging: Actions → *Content import (VM)* → `stages: LABS`, `gates: full`; then the screen Labs in Learn settings.
