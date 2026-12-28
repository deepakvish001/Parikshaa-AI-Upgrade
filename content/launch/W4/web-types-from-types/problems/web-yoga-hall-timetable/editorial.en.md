## The idea

`Thr morning` is a perfectly good text, so nobody complained. The page looked for `Thu morning`, found nothing, and called it free. We want two things: only right names in the plan, and a plan that still knows what stands under each name.

## Step by step

**1. A type of put-together names.**

```ts
export type SlotKey = `${Day} ${Slot}`;
```

This is a template text, but for types. TypeScript puts every day with every slot: 7 times 2, so 14 names.

**2. Check the plan without making it forget.**

```ts
type Week = Partial<Record<SlotKey, Session | "closed">>;
export const plan = { /* … */ } satisfies Week;
```

With `plan: Week` the names are checked too, but from then on every value is only "a session, or closed, or missing". `satisfies` checks against `Week` and lets the plan keep its own, narrower type. So `plan["Sat morning"].teacher` needs no test. The two misspelt names now show up as errors, one after the other.

**3. Ask for any slot.** For a key that comes from the page, the wide view is the right one. That is one line: `const week: Week = plan;`. Now `week[key]` may be `undefined`, and TypeScript makes you say what then.

**4. The free slots.** Go through the days, and in each day through the slots. Write the type at the key: `const key: SlotKey = ...`. Without it, a put-together text is just a `string`.

## Common mistakes

- **Everything that is not a class counts as free.** Then `Mon morning` is offered while the hall is shut.
- **Leaving `0` mats as it is.** `Meera, mats left: 0` sends people to a full class.
- **Slots outside, days inside.** All mornings come first, and the order is wrong.
- **`plan: Week`.** The names are checked, but the plan has forgotten its values, and `main.ts` complains.
- **`any` for the key.** `Thr morning` is back.

## The whole solution

[[code-tabs]]
