## The idea

An address names a **thing**. The method says what to do with it. Then five verbs become two lists, and whoever knows `/events` can guess the rest:

- `/events` is a list, `/events/shot-put-boys` is one thing from it;
- `/events/shot-put-boys/athletes` is a list that belongs to that one thing;
- `GET` reads a list, `POST` adds to the same list.

## Step by step

**1. The parts of the address.** What named the event in the query (`?event=…`) now stands in the path, and Express gives it in `req.params.id`. A query is still right for a wish about a list, such as a filter, but not for saying which thing is meant.

**2. Ask for the event first.** The register gives an empty list both for an event with no athletes and for an event that does not exist. Those are two different answers:

| | Answer |
|---|---|
| `/events/javelin-girls/athletes` | `200` and `[]`: the list is there, nobody is on it |
| `/events/kabaddi/athletes` | `404`: there is no such list |

Four routes need the same question, so it is one small function that stands before each of them:

```js
app.get("/events/:id/athletes", knownEvent, (req, res) => { /* the event is there */ });
```

**3. Something new was made.** `201` says so, and `Location` says where it lives now:

```js
res.status(201).location(`/events/${id}/athletes/${athlete.bib}`).json(athlete);
```

The caller can open that address at once, without building it from parts.

**4. The whole address must be true.** `/events/long-jump-girls/athletes/41` says "bib 41 in the long jump". Bib 41 exists, but throws the shot put, so this address leads nowhere: `404`. `req.params.bib` is text and the register wants a number, so `Number(...)` comes first.

## Common mistakes

- **`404` for an empty list.** The office's page then shows an error for every event that has just been opened.
- **`200` with `{"error": …}` inside.** A program looks at the status first. For it, all went well.
- **Checking only the last part of the address**, so that any athlete is found under any event.
- **`/events/:id/addAthlete`.** The verb has only moved. `POST` already says "add".

When an old API has users outside your team, the old addresses are kept for a while and send people on to the new ones. Here the office is the only user, so they go at once.

## The whole solution

[[code-tabs]]
