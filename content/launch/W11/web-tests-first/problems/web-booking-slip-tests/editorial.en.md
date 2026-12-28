## The way of thinking

The code gives back something with parts: an object with four fields, a list with several pins. You could compare part by part, but then you must remember every part, and the one you forget is the one that breaks. It is better to write down the **whole** answer once, and compare it in one go.

## Same thing, or same content?

`assert.equal` works like `===`. For two objects this asks: are they the very same object?

```js
assert.equal({ pin: "560001" }, { pin: "560001" });      // fails
assert.deepEqual({ pin: "560001" }, { pin: "560001" });  // passes
```

The object that `readSlip` makes and the one you write in the test are always two objects. So `equal` is red even when the code is right. `assert.deepEqual` goes inside and compares each field and each place of a list. A field too few or too many also makes it red.

- One value (a number, a text, `true`): `equal`.
- An object or a list: `deepEqual`.

## Text or number

A pin code looks like a number, but nobody adds two pin codes. It is a name made of digits, so it stays text. With `node:assert/strict`, `deepEqual` sees the difference between `"560001"` and `560001`. The one from plain `node:assert` does not.

## A list has an order

Use lines whose pins are different, or a list that comes back to front may look right. The length alone says only that something was counted.

```js
assert.deepEqual(pinsOf(lines), ["682001", "600004", "411001"]);
```

## Common mistakes

- **`assert.equal` on two objects.** The report says "Values have same structure but are not reference-equal". That sentence means: you wanted `deepEqual`.
- **`assert.ok(slip)`.** Every object is true, also an empty one.
- **Only some fields.** The test is green while the name still has its spaces.
- **Comparing `JSON.stringify` texts.** The same fields in another order make another text, so the test is red on right code. `deepEqual` does not mind the order of fields.

## The whole solution

[[code-tabs]]
