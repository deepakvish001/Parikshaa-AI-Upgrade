## The idea

Going back works the same for a text, a board or a number: the class only keeps values and never looks inside them. So the type becomes a parameter, `T`. The second half of the idea is to keep one list and one place in it. Every answer comes from the place, never from what a value looks like.

## Step by step

**1. Read the error.** In `main.ts`: `Type 'Steps' is not assignable to type 'Trail<Board>'`. The page needs a trail of boards, and in this class `now` is a `string`. Next to it, `Expected 0 type arguments, but got 1`: the page writes `new Steps<Board>(…)`, but the class takes no type.

**2. Open the class.**

```ts
export class Steps<T> implements Trail<T> {
  private readonly values: T[];
  private at = 0;
```

`implements` adds nothing to the class. It makes the compiler compare: leave out `forward`, and the error names it, right at the class.

**3. Getters read the place.**

```ts
get canBack(): boolean {
  return this.at > 0;
}
```

`back()` and `forward()` only move `at`. No value is lost on the way, so you can walk to and fro.

**4. `put`, in this order.** Is it the same? Then leave. Cut off what lies ahead. Add. Too many? Drop the oldest. Stand on the last one.

**5. `same`.** Two arrays with the same numbers are still two objects, so `Object.is` says no. The page knows how to compare boards and hands that function in.

## Common mistakes

- **`if (!value) return` after `pop()`.** A design without a name is `undefined`, and Back stops there. Ask how many there are, not what the value is.
- **What lay ahead is kept.** After a new step, Forward jumps into an old design.
- **`keep` counted without `now`.** One value too many stays.
- **`any` for `T`.** It takes everything, and a wrong value goes unseen.

## The whole solution

[[code-tabs]]
