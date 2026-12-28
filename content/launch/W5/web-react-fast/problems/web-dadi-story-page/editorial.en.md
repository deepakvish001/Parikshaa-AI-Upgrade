## The idea

The size and the paper colour the sheet, and the sheet stands around the story. So you cannot simply move the state into a small part beside the story. But you can give the sheet the state and hand it the story, ready made, from outside.

## Step by step

**1. The sheet has the state.** It does not know what stands on it:

```tsx
function Paper({ children }: { children: ReactNode }) {
  const [size, setSize] = useState(2);
  …
  return (
    <article id="paper" className={…}>
      <Tools … />
      {children}
      <Tools … />
    </article>
  );
}
```

**2. The page writes the story between its tags.**

```tsx
<Paper>
  <h2>{title}</h2>
  {story.map((part) => <Paragraph … />)}
</Paper>
```

**3. Why no paragraph is drawn.** `<Paragraph … />` only describes a paragraph. These descriptions are made when `ReadingPage` runs, and it has no state, so it runs once. When the size changes, only `Paper` runs. The `children` it gets are the very same objects as before. React sees the same description at the same place and leaves that part alone.

**4. Why the meanings stay open.** Each paragraph remembers its own `open`. It keeps this as long as React sees the same component at the same place in the page.

## Another right way

`const QuietParagraph = memo(Paragraph)` works if all its props stay the same. Here `hard={{ word, meaning }}` makes a new object each time, so the objects have to be made once, outside the component. The version with `children` does not depend on that.

## Common mistakes

- **`Paper` written inside `ReadingPage`.** Each draw makes a new function, for React a different component. It throws the old sheet away: the meanings close, the focus is gone, and all is drawn.
- **Two sheets, one for day and one for night.** With `<section>` in one branch and `<article>` in the other the story is built anew at every change of paper. Use one element and change its class.
- **`memo` with an object made on the way.** The object looks the same but is a new one, so nothing is skipped.
- **A size kept in each set of tools.** The set you did not press shows the old size.

## The whole solution

[[code-tabs]]
