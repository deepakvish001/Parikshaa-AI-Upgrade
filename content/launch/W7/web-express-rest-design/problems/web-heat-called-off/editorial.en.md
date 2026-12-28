## The idea

Two kinds of change happen to a heat, and each gets its own form.

**A field changes.** The status goes a step on. That is a `PATCH`: "here is the part that is new". But a status is not a free text. It is a small map of roads, and the server guards it.

**Something happened.** A heat was called off, by someone, for a reason. A `DELETE` would lose the heat, and `/cancelHeat` is an order, not a place. So the event becomes a thing of its own, a **cancellation**. A `POST` makes it, a `GET` reads it, and its reason has a home. The status `cancelled` only follows from it.

## Step by step

**1. The roads as data.** What may follow what stands in one object:

```js
const next = { planned: "running", running: "finished" };
```

A status with no entry, `finished` or `cancelled`, is an end. The same object also answers the question "may this heat be called off?".

**2. `400` or `409`.** Ask two questions, one after the other. *Is it a word that a `PATCH` knows?* `paused` is wrong on any day, for any heat: `400`. *Does it fit the heat as it is now?* `finished` is a good word, and still too early for a planned heat: `409`, a conflict with the present state. The same request may be right ten minutes later.

**3. The same again.** A referee on a poor line sends `running` twice. The second time the heat is what they want it to be, so `200` is the kind answer. A second cancellation is different: it may bring another reason, and the first must stay. So it is `409`, and the referee can read the first one with `GET`.

**4. Refuse first, change last.** All the questions come before the first line that writes. Then "nothing changes" is true without any undoing.

**5. The body may be missing.** `req.body` is `undefined` when nothing was sent. `req.body?.status` turns that into a `400` and not a crash.

## Common mistakes

- **Forbidding only the ends.** "Not finished, not cancelled" still lets a planned heat jump to `finished`.
- **Letting `PATCH` write `cancelled`.** Then there are heats called off without a reason.
- **`409` before `400`.** A caller who sent no reason hears about the state, mends that, and fails again.

At work such a map is called a **state machine**. In a database the question and the change go into one step, for example `UPDATE … WHERE status = 'planned'`, so that two referees cannot both win.

## The whole solution

[[code-tabs]]
