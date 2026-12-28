The rents of Shanti Niwas come from an old computer: some entries are numbers, some are texts, some are neither. Room 2 is asked for `₹145050`, and no error says why. **Correct `readable` and `amount` in `amount.ts`**; the other files are fixed.

`any` switches the compiler off. `unknown` also takes every value, but you may not use it until you have asked what it is:

```ts
function shout(x: unknown): string {
  if (typeof x === "string") return x.toUpperCase();
  return "not a text";
}
```

1. Make both parameters `unknown`. Now the compiler shows where the code trusts an entry too early.
2. `readable` says whether an entry holds an amount. `amount` gives it as a real number. The page calls `amount` only when `readable` said yes.

| Entry | Can be read? |
|---|---|
| a number, `0` too | yes, but not `NaN` |
| a text that is a number as a whole, such as `"1450"` or `"  900 "` | yes |
| any other text, an empty one or one with only spaces too | no |
| anything else, such as `null` or `true` | no |

`promise.ts` only asks the compiler whether your types are right; nothing in it runs. Do not use `any`, `as` or a `@ts-` comment in `amount.ts`.

**Example.** On **Ground floor** the rooms show `₹1250`, `₹1500`, `₹950` and `cannot be read`, and the total is `₹3700`.
