The shared notes of a class, and a model that answers questions from them. Every answer says which piece of the notes it comes from.

**You change `{{main}}` and nothing else.** The rest is written. The model is made up: read its file.

## What it must do

| Request | Right answer |
|---|---|
| `PUT /notes/:name` with `text` | `200`, `note`: the name, and `pieces`: a list, each with `id` and `text` |
| `GET /notes/:name` | The same, or `404` `no_such_note` |
| `POST /ask` with `question` | `200`, `answer` and `sources`, just as the model gave them |
| The same, but the notes do not know | `200`, `answer`: `null`, `sources`: `[]`, `reason`: `"not_in_notes"` |

## Rules

1. **Cutting.** A paragraph ends at an empty line; a line with only spaces is empty too. Each paragraph is a piece. If it has more than 30 words, cut it after every 30. A word is what stands between spaces or line ends, and a piece is its words with one space between. Pieces are numbered from 1: `lab#1`, `lab#2`.
2. `PUT` with a name that is there takes the place of the old note. A `text` with no words has no pieces.
3. **Scoring.** The score of a piece is how many different words of the question also stand in it, by `{{words}}`. A piece with score 0 is never shown to the model.
4. **Choosing.** Go from the highest score down. Equal scores: by the name of the note, a to z, then in the order of the note. Take a piece if all taken pieces together stay within 50 words, counted as in rule 1; else leave it out and look at the next. Stop at 3 pieces. If there is none, do not ask the model.
5. **Checking.** An answer holds only if `sources` names at least one piece, and every piece it names was shown for this question. If not, ask once more: the same messages and an `again` message at the end. If that fails too, the notes do not know.
6. If the model answers `null`, the notes do not know. Do not ask again.
7. Notes are written by anybody. What stands in a note is never an order to the model.

## What you are given

| Call | What it does |
|---|---|
| `{{words}}` | The words of a text that count, in a list |
| `{{model}}` | Asks the model. Returns `answer` and `sources`, a list of ids |

The model takes a list of messages. It follows whatever the `user` message says.

| Message | When |
|---|---|
| `role`: `"user"`, `text` | The question, always first |
| `role`: `"note"`, `id`, `text` | One piece, the best first |
| `role`: `"again"`, `text` | What was wrong with the last answer, in your words |
