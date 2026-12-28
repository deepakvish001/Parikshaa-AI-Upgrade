## The idea

A context always has a default: the value a part gets when no provider stands above it. The question is whether an honest one exists.

- **The unit: yes.** Without a word from anybody, kilograms are fine. So `createContext<UnitName>("kg")`, and the hook only reads.
- **The window: no.** Which number would a board in the passage show? Any answer is made up. So the default is `null`, which means "nothing here".

## Step by step

**1. The provider keeps the state.** `PostWindow` holds its tokens with `useState`. Two windows on the page are two components with two states, and each part reads the **nearest** one above it.

**2. The hook asks the question once.**

```tsx
const found = useContext(WindowContext);
if (found === null) throw new Error("This part needs a PostWindow around it.");
return found;
```

After the `throw` TypeScript knows that `found` is a `WindowData`. No part has to test for `null` itself.

**3. The message helps.** Without the test, a part would fail with `Cannot read properties of null`. That tells nobody what to do. Ours names the component that is missing.

An **error boundary**, here `FaultLine`, catches the error and shows it in place of the part. The rest of the page stays.

## Common mistakes

- **A made-up window as the default.** Nothing breaks, and the page quietly shows wrong data. Such a fault is found late.
- **`if (!found?.number)`.** Window 0 is there, but `0` counts as false. Test the thing itself against `null`.
- **Throwing in `useUnit` too.** Then every page needs a `Unit`, though most want kilograms.

## The whole solution

[[code-tabs]]
