## The idea

A card, a change and a form are not three new things. Each is `Member` seen from one side. If you type them out, they are right on that day only. If you say how each is made from `Member`, they move with it.

## Step by step

**1. The three shapes.**

```ts
export type MemberCard = Pick<Member, "name" | "flat" | "stays">;
export type Change = Partial<Omit<Member, "id">>;
export type EditForm = Required<Change>;
```

`Pick` keeps the fields you name, `Omit` drops them. `Partial` lets each field be left out, and `Required` takes that back.

**2. One text for each field.** `Record<keyof Change, string>` is an object with exactly these keys. The missing label for vehicles is now an error at `labels`, not an `undefined` on the page.

**3. One field's type.** `Member["stays"]` is the type that this field has in `Member`. A misspelt `tenent` is refused.

**4. Put the change over the member.** Go field by field.

```ts
note: change.note ?? member.note,
```

`??` takes the right side only for `undefined` and `null`. So an empty note and `0` vehicles count, and an empty name box, which `main.ts` sends as `undefined`, changes nothing. The `id` comes from the member alone.

## Common mistakes

- **`{ ...member, ...change }`.** It copies whatever is there: an `undefined`, and the paper's `id` too. The type `Change` has no `id`, but types do not remove a field from an object at run time.
- **`||` for `??`.** The last vehicle can never be sold, and a note never be emptied.
- **Giving the whole member as a card.** TypeScript allows it, because a member has all that a card needs. But then the office's note hangs by the lift.
- **`any` for the change.** A flat `102` would be let in again.

## The whole solution

[[code-tabs]]
