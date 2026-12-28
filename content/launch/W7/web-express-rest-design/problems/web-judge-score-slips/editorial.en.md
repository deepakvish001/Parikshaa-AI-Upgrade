## The idea

A status is not a grade for the caller. It says **what to do next**:

| Status | The judge should |
|---|---|
| `401` | say who they are |
| `403` | stop: we know who you are, and this is not yours |
| `404` | check the address |
| `400` | mend the message itself |
| `422` | mend what the message says |
| `409` | look at what is already there |

`401` and `403` are the pair most often mixed up. A new token may help against `401`. It does not help against `403`.

## Step by step

**1. The order is the design.** First who, then where, then whether they may, and only then what they wrote. Nobody learns from us what is wrong with their slip before we know them. In Express this order can be seen in one line:

```js
app.post("/rounds/:id/slips", knownJudge, knownRound, ownEvent, express.json(), (req, res) => { … });
```

**2. The body is read fourth.** With `app.use(express.json())` at the top, a broken body becomes an error before any of our functions runs, and a stranger gets `400`. A parser is a middleware like any other, so it can stand in this route, behind the first three.

**3. A broken JSON is an error, not a value.** The parser passes it on, and the function with four parameters answers it. `err.type` is `entity.parse.failed`.

**4. Can it be read?** `typeof score !== "number"` covers a missing score, `null` and `"8.5"`. When no body was sent, `req.body` is `undefined`, so `req.body?.score` keeps the route from falling.

**5. Is it allowed?** The limits come from the round. For half points, double the score: it must be a whole number.

**6. Is there one already?** The question is about this judge **and** this round, not the round alone.

## Common mistakes

- **`if (!score)`** takes a true `0` for a missing score. An athlete who falls at the start does get 0.
- **`Number(req.body.score)`** makes `"8.5"` a number, and `null` or an empty text a silent `0`.
- **`400` for everything.** Then a phone cannot tell "type it again" from "you are at the wrong ground".

Many teams use `400` where we use `422`. Both are found at work. What counts is that one API always does the same. The standard also wants a `WWW-Authenticate` header with a `401`, and the solution sends it; the checks do not ask for it.

## The whole solution

[[code-tabs]]
