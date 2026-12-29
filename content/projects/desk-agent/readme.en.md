A helper for a college desk. Students ask it a question. A model decides what to look up, and the desks of the college know the answers.

The server, the model and the desks are written. `{{main}}` stands between them. **You change `{{main}}` and nothing else.** The model is made up and its answers are fixed: read its file to see which questions it knows.

## What it must do

| Request | Right answer |
|---|---|
| `POST /ask` with `question` | `200`, `answer`: what the model said, and `turns`: how often you asked the model |
| The same, but the model does not finish | `200`, `answer`: `null`, `stopped`: `"too_many_turns"`, `turns`: `6` |

## Talking to the model

You call `{{model}}` with the whole conversation, a list. The model remembers nothing between two calls.

| Message | When |
|---|---|
| `role`: `"user"`, `text` | The question, always first |
| `role`: `"model"`, `calls` | What the model asked for, the list just as it came |
| `role`: `"tool"`, `id`, `result` | The result of one call, with the `id` of that call |

It returns `say`, a text, and is done. Or it returns `calls`, one or more, each with `id`, `tool` and `args`. Then every call needs a result before you ask again.

## The tools

`tools` holds each tool by its name. `args` says which arguments it needs and of which kind, for example `roll` is `{{kind}}`. `safe` says whether it may be run again. `{{run}}` runs it and returns its result.

## Rules

1. Go on until the model says something, for at most 6 turns. If the sixth turn still asks for tools, do not run them: stop.
2. The calls of one turn run at the same time, not one after another.
3. A tool that does not exist gets the result `error`: `"no_such_tool"`.
4. If an argument is missing or of the wrong kind, the tool is **not** run. The result is `error`: `"bad_args"`, and `arg`: the name of the argument.
5. A desk that does not answer throws an error. If the tool is `safe`, try again, 3 times in all. If it is not, never try again. If it still fails, the result is `error`: `"tool_failed"`.
6. None of these ends the question. The model gets the result and decides.
7. Two students may ask in the same moment. Their questions have nothing to do with each other.
