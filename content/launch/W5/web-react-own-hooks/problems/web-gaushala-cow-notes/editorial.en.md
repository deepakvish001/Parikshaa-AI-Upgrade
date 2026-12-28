## The idea

`useState` keeps a value for one place on the page. `localStorage` keeps a text under a name. Our hook joins the two, and the hard part is the name: it can change while the component stays. So the state must know which key a value belongs to. The general rule: when a parameter of a hook can change, ask what every line does with the new one.

## Step by step

**1. Read with care.** Nothing kept gives `null`, and a spoilt text makes `JSON.parse` throw. Both end in `first`:

```ts
const text = localStorage.getItem(key);
if (text === null) return first;
try {
  return JSON.parse(text);
} catch {
  return first;
}
```

**2. Keep the values by their key.**

```ts
const [values, setValues] = useState<Record<string, T>>({});
const value = values[key] ?? load(key, first);
```

When Surabhi is chosen, `key` is another one, and this line finds another value in the same draw. No effect is needed, as nothing has to be brought in line afterwards. `??` lets `0`, `false` and `""` through; `||` would throw them away.

**3. Set the value.** If `next` is a function, call it with the newest value and keep the result:

```ts
const now = typeof next === "function" ? next(load(key, first)) : next;
localStorage.setItem(key, JSON.stringify(now));
```

The storage already holds what the first call wrote, so the second call in the same click counts on from there. Writing happens here and nowhere else.

**4. Give it back as a pair.** `as const` makes it a pair for TypeScript. The caller picks the names, as with `useState`.

## Common mistakes

- **`useState(() => load(key))` alone.** It reads once. Ganga's note stays in the field when Surabhi is chosen.
- **An effect that writes when `key` or `value` changes.** It also runs when a cow is only looked at. For a moment it holds the old cow's value and the new cow's key. The panel fills with keys that nobody set.
- **`JSON.stringify(next)` when `next` is a function.** The page looks right, but the storage holds `undefined`. Come back to the cow later, and its feed is 4 kg again.
- **No `try`.** Choose Kapila, and the whole page is gone.

## The whole solution

[[code-tabs]]
