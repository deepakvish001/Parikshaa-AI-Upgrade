## Plan before you type

Six routes, but only three decisions:

1. **What is an application that is "there"?** One that was not deleted. This condition belongs into every filter, so it gets one name: `here(id)`.
2. **Who may still change it?** `PATCH` and the decision share one rule: only while it is `waiting`. So they share one function.
3. **What does every answer look like?** `shown` makes the JSON and `fail` makes the error.

[[code-tabs]]

## Two teachers, one moment

The heart of the task is `changeWaiting`. The condition `state: "waiting"` stands **inside the filter of the update**. The database changes one document as one step, so only the first decision still finds it waiting. The second finds nothing.

"Nothing found" has two meanings: decided already (`409`) or not there (`404`). One more read tells them apart. It comes after the update and only chooses the words, so it can do no harm.

`PATCH` does read before it writes, to compare `to` with `from`. That is safe, because no route ever changes `from`.

## The list

Ask for six, send five. If the sixth came, there is a next page. The page goes on with `_id` smaller than `after`, so an application that comes in between moves nothing.

## Common mistakes

- **`findOne`, then an `if`, then `updateOne`.** All teachers read `waiting`, and all of them get `200`. The last one wins, and nobody is told.
- **Forgetting the deleted ones in one place.** The list is right, but a teacher can still grant what is gone.
- **`next` whenever the page is full.** With exactly five left, the app asks for an empty page.
- **One answer for every miss.** An id that is nobody's is `404`, not `409`.

## If time is left

Say what you would add: a login for the teachers, a check that a day like `2026-02-30` exists, and an index on `roll` and `_id` for the list.
