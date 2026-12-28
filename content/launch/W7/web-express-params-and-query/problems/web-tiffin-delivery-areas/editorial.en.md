## The idea

What stands after the `?` is the query, and Express reads it into `req.query`. The caller decides what you find there:

| Address | `req.query.area` |
|---|---|
| no `area` | `undefined` |
| `?area=` | `""` |
| `?area=Camp` | `"Camp"`, a text |
| `?area=Camp&area=Aundh` | `["Camp", "Aundh"]`, a list |

Four shapes for one question. Bring them to one shape first, a list of names, and the rest is one line.

## Step by step

**1. Always make a list.** `[x].flat()` leaves a list as it is and puts a single value into one. `filter(Boolean)` throws out `undefined` and the empty text:

```js
const areas = [req.query.area].flat().filter(Boolean);
```

**2. No names left** means that nothing was asked for: send all.

**3. Filter the deliveries, not the names.** You walk through `deliveries` once, so the order stays and nothing comes twice.

The spaces need no work: Express has already turned `%20` and `+` into spaces.

## Common mistakes

- **`d.area === req.query.area`.** Right for one tick. With two, a text is compared with a list, and nobody gets a dabba.
- **`req.query.area.includes(d.area)` on whatever comes.** Lists and texts both have `includes`, but on a text it looks for a piece. `"Aundh Road".includes("Aundh")` is true, so Aundh comes along too.
- **`404` for an empty list.** The question was fine. The answer is: nothing today.
- **Looking only for `undefined`.** The form sends `?area=` as well, and no area is called `""`.

## The whole solution

[[code-tabs]]
