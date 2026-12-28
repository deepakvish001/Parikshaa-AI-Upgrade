## The idea

A form knows only text. It has no numbers, no `true`, and no lists. So the route has two jobs: read this kind of body, and turn each text into the kind of value the kitchen needs. After that, everyone else in the program can trust the order.

## Step by step

**1. Read the form.** `express.json()` leaves such a body alone. Its sister reads it:

```js
app.use(express.urlencoded());
```

**2. Check `rotis` while it is still text.** `/^\d+$/` asks for one digit or more and nothing else. Only then use `Number(rotis)`.

**3. A tick is there or not.** A ticked box without a value sends `on`; one that is not ticked sends nothing. So `spicy === "on"` is `true` or `false`.

**4. Make `extras` a list.** Sent twice it is a list, sent once it is a text, not sent it is `undefined`. The default `[]` covers the last case. `[extras].flat()` puts the value into a list, and opens it again if it was one already.

**5. Answer `303`.** It tells the browser: now `GET` this other address. Reloading that page does not send the order again.

## Common mistakes

- **`Number(rotis)` as the only check.** `Number("")` is `0`, so an empty field becomes an order without rotis.
- **`if (!Number(rotis))`** refuses the empty field, and with it an honest `0`.
- **`res.redirect` without a status** sends `302`. Browsers do the same with it, but only `303` promises a `GET`.

## The whole solution

[[code-tabs]]
