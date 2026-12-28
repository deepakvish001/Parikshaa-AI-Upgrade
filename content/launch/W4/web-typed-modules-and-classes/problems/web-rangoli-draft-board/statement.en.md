On this board you try out a rangoli before the festival. The board and the name each have Back and Forward, but the class behind them, `Steps`, knows only texts and cannot go forward. **Rewrite `Steps` in `steps.ts` so that it works for any type.** The other files are fixed.

A class can take a type, and `implements` lets the compiler check that nothing of the interface is missing:

```ts
class Box<T> implements Holder<T> {
  constructor(private item: T) {}
}
const box = new Box<number>(5); // here T is number
```

Write `class Steps<T> implements Trail<T>`; `Trail` is in `types.ts`. It is made with `new Steps<T>(first, keep, same)`.

- `now` is the value of this moment, at the start `first`.
- `put(value)` makes `value` the new `now`. Everything that lay ahead is dropped.
- `back()` and `forward()` go one value back or ahead. With none there, nothing happens.
- `canBack` and `canForward` say whether there is one.
- At most `keep` values are kept, `now` included. With one more, the oldest goes.
- `same(a, b)` says whether two values are equal. Without it, use `Object.is`. Putting a value equal to `now` changes nothing.
- `undefined` is a value too: a design without a name.

Only the members of `Trail` may be seen from outside. `promise.ts` only checks your types. Do not use `any`, `as` or a `@ts-` comment.

**Example.** Names `Diwali`, then `Pongal`. **Name back** shows `Diwali`, **Name forward** shows `Pongal`.
