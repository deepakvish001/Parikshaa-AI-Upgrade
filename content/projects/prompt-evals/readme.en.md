A tool that tries a prompt on a list of cases and says which answers are right. Then it compares two runs.

The server and the model are written. **You change `{{main}}` and nothing else.** The model is made up: read its file.

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /runs` with `prompt`, `cases` | `200`, `run` (its id: `r1`, `r2`, …), `passed`, `failed`, `errors` (three numbers) and `results` | |
| `GET /runs/:id` | `200`, the same again | `404` `no_such_run` |
| `GET /compare?before=r1&after=r2` | `200`, five lists of case ids: `better`, `worse`, `same`, `only_before`, `only_after` | `404` `no_such_run` |

A case has `id`, `input` and `check`. The ids in one run are all different. A result has `id` and `result`:

| `result` | When | Also has |
|---|---|---|
| `"pass"`, `"fail"` | The model answered, and the answer is right or wrong | `answer`, just as it came |
| `"error"` | Nobody can say if it is right | `why`: `"model_failed"` or `"bad_check"` |

## The checks

| `kind` | The answer is right when |
|---|---|
| `"exact"` | without spaces and line ends around it, it is the text `want` |
| `"contains"` | every text of the list `want` stands in it; capital letters make no difference |
| `"number"` | its last number is at most `within` away from `want`. `42,500` is 42500, and a minus in front counts |
| `"json"` | the whole answer is one JSON object with every field of `want` at the same value. `"2"` is not `2`. More fields do no harm |

An answer in which there is no number, or no JSON, is a `fail`.

## Rules

1. The model takes 4 calls at one time, from all runs together. When one is over and a case is waiting, the next begins at once.
2. `results` stand in the order of the cases, whichever answer came first.
3. When a call throws an error, ask again, 3 times in all. If the third fails too, the result is `"model_failed"`.
4. If `check` is missing, has no `want` or has another `kind`, the result is `"bad_check"`, and the model is not asked.
5. Whatever happens to one case, the others go on.
6. **Comparing** goes by the id of a case. `better`: it passes now and did not before. `worse`: it passed before and does not now. `same`: all others that are in both runs. An `error` is not a pass. `only_before` stands in the order of the old run, the other lists in the order of the new one.

Nothing has to outlive a restart.

## What you are given

| Call | What it does |
|---|---|
| `{{model}}` | Asks the model and returns its answer, a text. It takes a moment, and it may throw |
| `{{at_once}}` | How many calls it takes at one time |
