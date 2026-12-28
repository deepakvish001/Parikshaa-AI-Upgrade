## The idea

A filter in `useState` lives in one tab and dies with it. A filter in the **address** can be sent, saved, reloaded and undone with Back. So the address holds the truth, and the fields only show it and change it.

Three hooks from `next/navigation` do the work: `useSearchParams()` reads the query, `usePathname()` gives the path, `useRouter()` goes to a new address.

## Step by step

**1. Build one address** from both values. Start with an empty `URLSearchParams` and set only what is not empty. The other field stays, `page` is gone, and an empty field leaves no key.

**2. Push or replace.** Both open the new address. `router.push` adds a step to the history, `router.replace` writes over the current one. Nobody wants to press Back once for each letter, so typing replaces. A choice is a step one may want to undo, so it pushes.

**3. Do not lose letters.** The new address arrives a little later, when the server has answered. A field that shows only the address jumps back to the old text for that moment, and the next letter is added to the old text.

```tsx
const [name, setName] = useOptimistic(params.get("q") ?? "");

startTransition(() => {
  setName(value);
  router.replace(addressOf(value, source));
});
```

`useOptimistic` shows your value while the transition runs, and after it what the address says. That is why Back and the menu work too, with no extra line.

A `useState` beside the address is also right, if you take over the address whenever it changes by itself.

At work people often wait some 200 ms after the last letter before they ask the server. It saves requests; the rules stay the same.

## Common mistakes

- **`push` for every key.** Back then takes away one letter at a time.
- **An address from one field only.** `?source=insect` throws the name away.
- **The whole old query copied.** `page=2` comes along, and the short new list has no second page.
- **`useState(params.get("q"))` and nothing more.** The first value is read only once. After Back the list is right, but the fields still show the old words.

[[code-tabs]]
