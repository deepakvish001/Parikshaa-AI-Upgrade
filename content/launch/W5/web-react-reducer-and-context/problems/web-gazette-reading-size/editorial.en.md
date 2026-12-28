## The idea

The size is needed in many places: in two pickers and in every text, some of them four components deep. So the state belongs in `Reading`, above all of them. Passing it down by props would mean to change every component on the way, though none of them needs it. A **context** goes past them: a component above offers a value, and any component below takes it.

## Step by step

**1. Create the context.** `createContext` stands outside the components, once in the file. What you give it is the value for a component that has no provider above it.

**2. Offer the value.**

```tsx
<ReadingContext value={{ settings, change }}>{children}</ReadingContext>
```

The value holds the settings of now **and** a way to change them. Both pickers need the second part.

**3. Read it where it is used.** `useContext(ReadingContext)` in `PrintText` and in `SizePicker`. When `Reading` gets a new state, every component that reads the context draws again. The front page and the stories between do not have to know.

**4. Change one part, keep the rest.** `{ ...now, ...part }` puts a new size into the old settings.

## When is it worth it?

For one or two steps, props are clearer: you see where a value comes from. A context is right for something that a whole part of the page shares.

## Common mistakes

- **A copy in the picker.** It looks right while you use one picker. The other one never hears of the change.
- **`useState(settings.size)` in the text.** The first value is taken once, when the text appears. Read the context at each draw instead.
- **Setting only the size.** The rest of the settings falls back to the start.

## The whole solution

[[code-tabs]]
