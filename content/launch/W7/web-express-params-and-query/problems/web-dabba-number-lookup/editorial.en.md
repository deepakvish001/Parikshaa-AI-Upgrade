## The idea

Two things can go wrong, and the caller must do something different for each. `400` says: your request is wrong, type it again. `404` says: the request is fine, but there is no such thing. So the route asks two questions, one after the other: is this a number at all, and does a dabba have it?

## Step by step

**1. Look at the text, before you turn it into a number.** The rule speaks of how the number is written, so check what was written:

```js
/^\d+$/.test(req.params.number)
```

`\d+` is one or more digits. `^` and `$` tie it to the start and the end, so nothing else may stand beside them.

**2. Now `Number()` is safe.** With digits alone it has no surprises, and `Number("027")` is `27`.

**3. Then look for the dabba.** None found: `404`. Both refusals `return`, so each request gets one answer.

## Common mistakes

- **`isNaN(Number(text))` as the check.** `Number` reads more than people do: `1e1` is `10` and `0x5` is `5`, so a slip of the finger opens a real dabba. `2.5` passes too.
- **`parseInt`.** It stops at the first letter and keeps what it has, so `12a` becomes `12`.
- **`/\d+/` without `^` and `$`.** It is content with one digit somewhere, and `12a` has two.
- **`if (!number)`.** `0` counts as false, and a number typed well is refused.
- **Comparing the texts.** `"027"` and `"27"` are different texts for the same dabba.

## The whole solution

[[code-tabs]]
