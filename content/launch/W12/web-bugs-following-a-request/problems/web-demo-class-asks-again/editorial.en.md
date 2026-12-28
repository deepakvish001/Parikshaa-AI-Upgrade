## What we saw

Two reports, two paths. We take them one after the other, and begin with the father. He filled in both fields, and the network panel agrees with him:

```
POST /api/demos/physics-12/requests   400
sent      {"student":"Sana Pathan","phone":"99210 77881"}
answer    {"error":"Name and phone are needed"}
```

The name left the page. The server says that it has none. So it was lost on the way between the two.

## What to ask next

**What did the server read?** One line in the route, `console.log(req.body)`, prints `undefined`. It is not that the name is missing: there is no body at all.

**Who reads the body?** `express.json()` in `server.js`. The same line works for the desk's tablet, so compare the two requests, headers too:

```
tablet    content-type: application/json
page      content-type: text/plain;charset=UTF-8
```

The words are the same, the label is not. `JSON.stringify` makes a text, and for a text the browser writes `text/plain`. `express.json()` opens only what is labelled as JSON, and leaves the rest alone without a word. Then `req.body ?? {}` turns "nothing was read" into "nothing was typed", and the refusal sounds as if the father were to blame.

**Now Leena's places.** The page shows what it gets, and the server really sends `"left":null`. JSON has no word for `NaN` and writes `null`. So a sum went wrong: `settings.places - taken`. Print the settings:

```
{ phone: '98220 41170', places: NaN }
```

The phone is there and the places are not. `lib/settings.js` asks for `DEMO_PLACES`, and `settings.txt` says `PLACES_PER_DEMO`. A setting that is not there is `undefined`, `Number(undefined)` is `NaN`, and `NaN === 0` is false, today and for the hundredth child too. That is why the class was never full.

## The repair

In `public/demos.js` the request gets its label:

```js
headers: { "content-type": "application/json" },
```

And `lib/settings.js` uses the name that the office uses:

```js
places: Number(process.env.PLACES_PER_DEMO),
```

Teaching the server to read `text/plain` as JSON works as well. We repair the page, since it was the page that said the wrong thing.

## Repairs that only look right

- **`process.env.DEMO_PLACES ?? 4`.** Four chairs, four places, all is well. Until the office gets a bigger room, sets 12, and nothing happens.
- **Sending a form and reading a form.** The page works, and the tablet now gets "Name and phone are needed".
- **Taking out the refusal.** Sana's father sees good news, and in the database stands a request without a name and a phone.
- **`|| 0` behind the sum.** No more `null`: every class is `Full`.

## How to see it sooner

Check the settings once, at the start, and stop with a sentence such as "PLACES_PER_DEMO is not set". A server that does not start is noticed in a minute, a `NaN` after seven children. And for a wrong request, look at the headers as well as the body.

One thing is still open: two parents who take the last place at the very same moment. That is a story of its own, "One seat, two confirmations".

[[code-tabs]]
