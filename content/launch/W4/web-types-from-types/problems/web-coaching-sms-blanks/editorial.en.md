## The idea

The template already says which values it needs. The type can read that from the text, so nobody has to keep a second list by hand.

```ts
export type Blanks<T extends string> = T extends `${string}{${infer Name}}${infer Rest}` ? Name | Blanks<Rest> : never;
```

It is a question with two answers. Does `T` look like "something, `{`, a name, `}`, the rest"? If yes, take the name, and ask the same question about the rest. If no, there is no blank left: `never`, which adds nothing to a union.

## Step by step

**1. Follow one text.** For `Test in {subject} on {day}` the first look finds `subject` and leaves ` on {day}`. The second finds `day` and leaves an empty text. The third finds nothing. Together: `"subject" | "day"`. A name that stands twice is still one name in a union.

**2. Tie the values to the template.**

```ts
export function fill<T extends string>(template: T, values: Record<Blanks<T>, string>): string
```

`T` must be the text itself, not `string`. That is why `templates.ts` ends in `as const`.

**3. Fill in one pass.**

```ts
return template.replace(/\{([a-z]+)\}/g, (blank, name) => given[name] || blank);
```

`replace` walks over the template once and never looks at what it has put in, so a value `{time}` stays as typed. `|| blank` puts the blank back for an empty value.

**4. Why a function in `replace`?** In a plain text as the second argument, `$&` means "what was found". What a function returns goes in letter for letter.

## Common mistakes

- **One value after another in a loop.** If the name is typed as `{time}`, the next round fills it in as well.
- **`replace` with a plain text to look for.** It changes only the first one: "come before {time}" stays.
- **`given[name] ?? blank`.** An empty text is not `null`, so the blank vanishes and nobody notices.
- **`any`.** The page works, but a misspelt blank goes out to every parent.

## The whole solution

[[code-tabs]]
