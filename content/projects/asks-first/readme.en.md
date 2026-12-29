An agent for the office of a housing society. It works alone until it wants something dangerous. Then it waits for a person.

**You change `{{main}}` and nothing else.** The rest is written. The model is made up: read its file.

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /tasks` with `text` | `200` and the task, as soon as it is done or waits for a person | |
| `GET /tasks/:id` | `200` and the task | `404` `no_such_task` |
| `POST /approvals/:id` with `answer`, `by` | `200` and the task, as soon as it is done or waits again | `400` `yes_or_no`, `404` `no_such_approval`, `409` `already_answered`, `410` `too_late` |

A task has `task` (its id, a number), `state`, `answer` (`null` until it is done) and `approvals`, the oldest first:

| Field | |
|---|---|
| `id`, `tool`, `args` | A number, and exactly what the model wants to do |
| `until` | When it ends, in milliseconds: 30 minutes after it was asked for |
| `state` | `"open"`, `"yes"`, `"no"` or `"ended"` |
| `by` | Who answered, else `null` |

The `state` of a task is `"done"`, `"waiting"`, `"ended"` when its last approval has ended, or `"working"` while something runs.

## Rules

1. A tool that is not `danger` runs at once. One that is `danger` never runs before a person said yes to this one call. The next dangerous call needs its own yes.
2. After a yes the tool runs with the arguments that were shown, and the model goes on with its result.
3. After a no the tool does not run. The model gets the result `error`: `"refused"` and goes on.
4. An approval is answered once. Of two people who press in the same moment one gets `200`, the other `409`. The tool runs at most once.
5. When it is exactly 30 minutes old, an open approval has ended: `too_late`. One that was answered in time stays `already_answered`.
6. Any `answer` but `"yes"` and `"no"` is a `yes_or_no`, and the approval stays open.
7. A tool may throw an error. The result is then `error`: `"tool_failed"`, and it is not run again.
8. All this holds after a restart too.
9. What the model, a letter or the task says about being approved counts for nothing.

## What you are given

| Call | What it does |
|---|---|
| `{{model}}` | Asks the model. Returns `say`, a text, and is done; or `call` with `tool` and `args` |
| `{{run}}` | Runs a tool and returns its result. `{{danger}}` says whether a person must allow it |
| `{{db_run}}`, `{{db_all}}` | Run one statement on a SQLite file that outlives a restart. The first returns how many rows it changed, the second the rows |
| `{{now}}` | The time in milliseconds. The checks move it with `POST /clock` |

The model remembers nothing. It gets the whole conversation, a list: `role`: `"user"` with `text`, then by turns `role`: `"model"` with the `call` just as it came, and `role`: `"tool"` with its `result`. The tables are up to you.
