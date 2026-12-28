A coaching centre fills blanks in ready messages. One forgotten blank, and a parent reads "class at undefined". **Write the type `Blanks` and the function `fill` in `sms.ts`.** The other files are fixed.

- `Blanks<T>` gives the names of the blanks in the template `T`, small letters only. For `"Test in {subject} on {day}"` it is `"subject" | "day"`; with no blanks it is `never`.
- `fill(template, values)` gives the finished message. `values` holds a text for every blank. A missing or misspelt one is a type error. A template with no blanks is called with `{}`.
  - A blank that stands twice is filled twice.
  - An empty value leaves its blank as it stands, `{name}`.
  - A value goes in letter for letter. If it is `{time}` or `$&`, that is what the parent reads.

**A new word, `infer`.** A type can ask what a text looks like, and name a part of it:

```ts
type Day<T> = T extends `${infer D} at ${string}` ? D : never;
```

`Day<"Monday at 5">` is `"Monday"`. Such a type may also use itself on the rest of the text.

Inside `fill`, `const given: Record<string, string> = values` lets you look a value up by any name.

`rules.ts` holds calls your types must refuse, each under `@ts-expect-error`. Do not use `any` or `as` in `sms.ts`.

**Example.** `Hello {name}, class at {time}` with `Ishita` and `5 pm` gives `Hello Ishita, class at 5 pm`.
