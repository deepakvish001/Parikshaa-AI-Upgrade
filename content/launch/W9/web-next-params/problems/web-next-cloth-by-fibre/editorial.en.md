## The idea

The address is written by other people: a friend, an old bookmark, a search engine. So the same key can come once, twice, empty or not at all. Next.js gives you what is there:

| Address | `fibre` in `searchParams` |
|---|---|
| `/cloths` | `undefined` |
| `/cloths?fibre=silk` | `"silk"` |
| `/cloths?fibre=silk&fibre=wool` | `["silk", "wool"]` |
| `/cloths?fibre=` | `""` |

Four forms are too many for the rest of the page. Make **one form** out of them first, a list, and everything after it is easy.

## Step by step

**1. Say the type honestly**: `Promise<{ fibre?: string | string[] }>`. TypeScript then reminds you of the forms you forget. `PageProps<"/cloths">` has the same type for every key.

**2. Turn it into a list.**

```tsx
function toList(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  const list = Array.isArray(value) ? value : [value];
  return list.filter((item) => item !== "");
}
```

**3. Filter.** An empty list means "everything". Otherwise keep the cloths whose fibre is in it.

**4. Mark the links** with the same list, so that the list and the menu can never disagree.

This page reads the address, so Next.js draws it anew for each request and not during the build. The filter needs no script in the browser: every choice is a link. That is why it can be sent, saved and opened in a new tab.

## Common mistakes

- **`fibre.includes(cloth.fibre)` on the raw value.** Both texts and lists have `includes`, so TypeScript is content. But in a text it looks for a **piece**: `"tussar-silk"` holds `"silk"`, and silk sarees slip in. With two fibres it works, because then it is a list.
- **Only the first value.** `fibre[0]` of a list forgets the second fibre.
- **The empty value kept.** `?fibre=` comes from a form where nobody chose anything. No cloth has the fibre `""`, so the page is empty.

[[code-tabs]]
