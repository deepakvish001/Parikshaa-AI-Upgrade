## The idea

You cannot make a folder for each stall: next year there are other numbers. So the folder gets a name in square brackets, and that name stands for "whatever is written here".

| Address | `params`, once it is there |
|---|---|
| `/stalls/7` | `{ id: "7" }` |
| `/stalls/007` | `{ id: "007" }` |
| `/stalls/abc` | `{ id: "abc" }` |

The word in the brackets is yours. In a folder `[number]` the value would be `params.number`.

## Step by step

**1. Wait for the params.** They come as a promise, so take the value out with `await`:

```tsx
export default async function StallPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
```

**2. Make a number of the text.** An address is text, and `getStall` compares with `===`, where `"7"` and `7` differ. `Number(id)` gives 7 for `"7"` and for `"007"`. For `"abc"` it gives `NaN`, which is equal to nothing, so no stall is found.

**3. Think of the missing stall first.** `getStall` may give `undefined`. Answer that case and return. After it TypeScript knows that `stall` is there.

**4. Show the stall's own data.** Take the number from `stall.id`, not from the address.

There is a shorter way to write the type. Next.js makes it from your folders, and you need no import:

```tsx
export default async function StallPage({ params }: PageProps<"/stalls/[id]">) {
```

A wrong folder name in it is a type error. Both ways are fine.

## Common mistakes

- **No `await`.** Old answers on the net write `{ params: { id: string } }` and read `params.id` at once. The site builds, but a promise has no `id`, so you get `undefined` and never a stall. With the right type, TypeScript finds this mistake for you.
- **The type `Promise<{ id: number }>`.** This builds too, but a type changes no value: `id` is still text, and no stall is ever found.
- **The heading made from `id`.** `/stalls/007` then says "Stall 007". Anyone can type anything into an address.
- **`stall?.name` and nothing more.** The question mark stops the crash, but the visitor reads "Stall undefined: undefined".

[[code-tabs]]
