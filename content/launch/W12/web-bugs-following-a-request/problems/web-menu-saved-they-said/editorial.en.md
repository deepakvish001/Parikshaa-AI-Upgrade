## What we saw

The page says Saved, and the dish is not there. One of the two is wrong, and the page only repeats what it believes. So we do both things of Shabnam's Saturday again, with the network panel open:

```
POST /api/menu   200   {"error":"The rate is a whole number from 1 to 2000"}
POST /api/menu   409   {"error":"Paneer Tikka is on the menu already"}
```

Under both lines the page says Saved.

## What to ask next

**The status first, then the body, then the page.** Do the three agree?

| | status | body | page |
|---|---|---|---|
| Phirni, ₹0 | all is well | refused | Saved |
| Paneer Tikka | refused | refused | Saved |

In the second row the server does everything right. Status and body both say no, and the page still says Saved. So the page does not look. In the first row there is a second trouble: the status says yes and the body says no. That is what Raju told us. His tablet goes by the status, and it was cheated only once.

Two rows, two bugs. With the Phirni alone we would have found one of them, and perhaps the wrong one first.

## Where it was

**On the server,** in `routes/menu.js`. The refusal was sent, but nobody set a status, and then Express sends `200`:

```js
if (problem) return res.status(400).json({ error: problem });
```

**On the page,** in `public/menu.js`. The helper `send` read the body and gave it back, and both callers threw it away. The surprise is in `fetch`: it only throws when no answer comes at all. A `400`, a `409`, even a `500` is an answer, and the code runs on to the next line. Somebody has to ask `response.ok`, which is true from 200 to 299:

```js
const answer = await response.json();
return { ok: response.ok, answer };
```

```js
if (!ok) return tell("", answer.error);
```

This line comes before `form.reset()`, so what was typed stays. The same line is needed at the button **Change**.

## Repairs that only look right

- **Asking for `answer.error` on the page.** Shabnam is content. The server still says `200` for a dish that it refused, and Raju's tablet goes on ticking. So does every other caller, and every log that counts errors by status.
- **Only the page, with `response.ok`.** That is the right question, but for the Phirni the server answers it wrongly. Saved, for ₹0.
- **Only the form.** The changed rate has a call of its own, and there the news is still good whatever happens.
- **`form.reset()` before the look at the answer.** The refusal is shown, and Shabnam types everything again.

## How to see it sooner

For every request that saves something, try one refusal by hand and look at three places: status, body, screen. They must say the same. Most people try only the good case, and there this app was perfect.

On the page, let one helper do all the asking and let it look at `ok`, so no caller can forget it. On the server, search for `json({ error` and see that a status stands before each one.

[[code-tabs]]
