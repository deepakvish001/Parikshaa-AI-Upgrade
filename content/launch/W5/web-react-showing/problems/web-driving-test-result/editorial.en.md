## The idea

A component is a function, and a function may return early. Deal with the special cases first, one `if` each. What is left at the bottom is the ordinary case, and it needs no more questions.

## Step by step

**1. Nobody.** This comes first, before anything reads from `candidate`:

```jsx
if (!candidate) return null;
```

`null` means: draw nothing. The tray stays empty. From the next line on, we know that there is a person.

**2. The person did not come.** This slip is short, so it gets its own `return`:

```jsx
if (!candidate.came) {
  return (
    <article className="slip">
      <h2 className="name">{candidate.name}</h2>
      <p className="result">Absent</p>
    </article>
  );
}
```

**3. The person came.** Only here do we look at the marks:

```jsx
<p className="result">{candidate.marks >= 12 ? "Passed" : "Failed"}</p>
```

You can also write one `return` with `? :` and `&&` inside. It works, but the reader has to keep three cases in mind at once. With early returns each slip can be read by itself.

## Common mistakes

- **Reading before asking.** With `const { name } = candidate;` in the first line, the check below comes too late. `null` has no name, the component stops with an error, and React takes the whole page away.
- **An empty slip is not nothing.** `return <article className="slip" />` leaves a white piece of paper in the tray. For nothing, return `null`.
- **`!candidate.marks` for absent.** No marks and 0 marks both count as false. Meena came and got 0, and her slip would say `Absent`. The object has `came` for this question.
- **`> 12` for the pass mark.** Harpreet has exactly 12 marks, and 12 is a pass. "Or more" is `>=`.

## The whole solution

[[code-tabs]]
