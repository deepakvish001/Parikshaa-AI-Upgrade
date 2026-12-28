## The idea

An address is text. In `/customers/12` the `12` is two characters, and Express gives them to you as they came: `req.params.id` is `"12"`, never the number `12`. In the list the `id` is a number. `===` never finds a text equal to a number, so the old code found nobody, and `res.json(undefined)` sent a `200` with an empty body.

## Step by step

**1. Compare the same kind of thing.** Turn the number of the list into text:

```js
customers.find((c) => String(c.id) === req.params.id)
```

Now `"12abc"` is simply a text that no customer has. No rule about letters is needed.

**2. Answer when nobody is found.** `find` gives `undefined` then. Say so with `404`, and `return`, so that the line below does not send a second answer.

## Common mistakes

- **`parseInt(req.params.id)`** reads the digits at the front and forgets the rest: `parseInt("12abc")` is `12`, and a wrong address shows Imran's card.
- **`customers[id - 1]`** takes the place in the list for the id. It breaks as soon as one customer has left.
- **`200` with an error inside.** The program that asked looks at the status first, and believes that all is well.

## The whole solution

[[code-tabs]]

`Number(req.params.id)` works here too. It has corners of its own: `Number("1e1")` is `10`. The next problem looks at them.
