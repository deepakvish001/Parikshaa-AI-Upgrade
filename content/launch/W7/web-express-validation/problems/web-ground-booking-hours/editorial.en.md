## The idea

Some rules need two fields at once. No field alone is wrong when a booking ends before it starts. So there are two rounds: first each field by itself, then the pairs. For every pair, answer three questions: **what** is compared, **when** may it be compared, and **where** does the fault stand?

## Step by step

**1. Fields first.** `z.iso.datetime({ offset: true })` wants the date, the time and the zone. Without `offset: true` it takes only `Z`. A time without a zone is refused: nine o'clock in Kochi and nine o'clock in London are not the same moment.

**2. Compare moments, not texts.** `16:00+05:30` comes before `12:30Z`, but as text it looks later. `Date.parse` turns both into milliseconds, and the zone is gone:

```js
const length = ({ start, end }) => Date.parse(end) - Date.parse(start);
```

Three hours is now a plain number: `3 * 60 * 60 * 1000`.

**3. Where.** `refine` on the object puts its fault on the whole object. `path: ["end"]` puts it on the field that the person should mend.

**4. When.** This is the surprise. A plain `refine` on the object

- does **not** run when some field has a wrong type, so `"minPlayers": "8"` hides that the end is before the start;
- **does** run when a field has the right type but breaks its own rule, so a `start` without a zone is compared all the same.

Its option `when` lets us say it ourselves. `right("start", "end")` checks just these two with `Fields.pick`, and the rule runs only if they are right.

**5. One form for the answer.** `new Date(start).toISOString()` always gives `Z`. Whoever reads the list can compare the times without thinking about zones.

## Another way, just as good

Check the fields, then look at the pairs with two plain `if`s. Or make one small schema for each pair, run all of them and join the errors. `when` is only the way to keep it in one schema.

## Common mistakes

- **`b.end > b.start` on texts.** It works in every test where both zones are the same.
- **Whole hours.** `Math.floor(ms / HOUR) <= 3` lets three hours and fifty minutes pass. Compare milliseconds.
- **`<` for `<=`.** Exactly 3 hours is fine, and `minPlayers` may equal `maxPlayers`. An end equal to the start is not.
- **`path` forgotten.** Then `issue.path[0]` is `undefined`, and the answer names no field at all.

## The whole solution

[[code-tabs]]
