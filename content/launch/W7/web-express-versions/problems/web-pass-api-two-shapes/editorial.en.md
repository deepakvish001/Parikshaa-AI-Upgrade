## The idea

Two versions of an API are two ways to **say** the same thing, not two programs. There is one place that knows what a pass is and what is allowed. Each version only translates: its words into ours on the way in, ours into its words on the way out.

## Step by step

**1. One function for each shape.** All that `/v1` says about a pass goes through one function, for one pass and for a list:

```js
const toV1 = ({ id, holder, zones, pricePaise, status }) => ({ id, name: holder, /* … */ });
```

It names every field. With `{ ...pass, name: pass.holder }` the old answer would grow each time somebody adds a field to the service.

**2. What the old shape cannot say.** `/v1` has room for one zone. Showing the first of two would be a lie that nobody notices. So we choose a value that is true, `MANY`, and write it down.

**3. The way in.** `Math.round(price * 100)` and `[zone]`, then the same `createPass` as `/v2`. A missing `zone` becomes `[undefined]` and a missing price `NaN`; the service refuses both, so the rules stand in one place.

**4. Errors belong to the shape too.** The service throws, and Express 5 passes it on. Each version has its own error function:

```js
app.use("/v1", tellErrors(({ message }) => ({ error: message })));
```

Why on `app`, and not inside the router? A broken body fails in `express.json()`, before any router. Express then skips routers and looks for functions with four parameters, and a path in front of them still counts.

At work the oldest version is taken away one day. With this layout that means to delete one router and two small functions.

## Common mistakes

- **`/v1` keeps its own list.** Each version looks right alone. A pass bought in the old app is not there in the new one.
- **Rupees sent on as paise.** `/v1` reads back `450`, all seems well, and `/v2` shows a pass for 450 paise.
- **One error function at the end.** The old app looks for a text in `error`, finds an object, and shows `[object Object]`.

## The whole solution

[[code-tabs]]
