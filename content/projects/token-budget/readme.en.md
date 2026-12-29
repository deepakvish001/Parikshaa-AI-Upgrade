A gate in front of two paid models, a large one and a small one. Each team of the college has a budget for the day, in paise.

The server and the models are written. **You change `{{main}}` and nothing else.** The models are made up: read their file.

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /ask` with `team`, `question` | `200`, `answer`, `from`: `"large"`, `"small"` or `"cache"`, `cost`, `left` | `404` `no_such_team`, `402` `over_budget` with `left`, `502` `model_failed` with `left` |
| `GET /report` | `200`, `day`: today, like `"2026-11-02"`, and `teams` | |

`teams` has every team that has a budget, by name from a to z. Each has `team`, `spent`, `left`, and how often each thing happened today: `large`, `small`, `cache`, `failed`, `refused`.

## Rules

1. **Before a call.** The estimate is the tokens of the question plus the longest answer of that model, times its price. It is held back until the call is over. `left` is the budget, less what was spent today, less what is held.
2. **Which model.** The large one if its estimate is not more than `left`. Otherwise the small one, by the same rule. Otherwise `over_budget`, and no model is asked.
3. **After a call.** `cost` is the `tokens` the model reports, times its price. Only that is spent.
4. Several questions of one team may come in the same moment. Together they never pass the budget.
5. **A call that fails** costs nothing, and what was held comes back. The gate does not try again by itself. It counts as `failed` alone.
6. **The same question** of the same team on the same day is not asked twice: the answer comes from the cache and costs 0, even when nothing is left. Capital letters and extra spaces make no difference. It is known once its first answer is there. Another team's answers are never used.
7. **A day** begins at midnight in India, 5 hours 30 minutes ahead of UTC. Then every budget is whole again, the cache is empty and the counts are 0. A call belongs to the day on which it was asked.

Nothing has to outlive a restart.

## What you are given

| Call | What it does |
|---|---|
| `{{ask}}` | Asks the large model. Returns `text` and `tokens`, or throws an error. The small one works the same way |
| `{{price}}`, `{{most}}` | What one token costs in paise, and the longest answer in tokens |
| `{{tokens}}` | How many tokens a question has |
| `{{budgets}}` | What each team may spend in a day |
| `{{now}}` | The time in milliseconds. This clock stands still until the checks move it with `POST /clock` |
