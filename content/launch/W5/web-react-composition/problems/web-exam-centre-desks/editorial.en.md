## The idea

Three facts travelled through four parts, and only the last ones used them. A new desk with other facts would need new props in every file. Turn it around: the desk knows the facts, so the desk draws the pieces, and the layout only says where a piece stands.

## Step by step

**1. The desk draws what is its own.**

```jsx
<Layout
  title={`${candidate}'s desk`}
  badge={<span className="badge">Seat {seat}</span>}
  menu={<button type="button" onClick={onCall}>Call the invigilator</button>}
>
```

`onCall` is used in the file that got it. It travels inside the finished button, and nobody on the way has to name it.

**2. The layout puts the parts into each other.**

```jsx
<Header title={title}>
  <Toolbar>
    {badge}
    <CornerMenu>{menu}</CornerMenu>
  </Toolbar>
</Header>
```

One look shows what stands in what. `Header`, `Toolbar` and `CornerMenu` do not import each other any more.

**3. The small parts keep only their own work.** The header has its bar, the toolbar its row. The corner menu knows if it is open, because that is its own affair. What is inside is `children`.

## Common mistakes

- **A condition in the layout.** `candidate ? … : …` works for two desks. The third one means opening the layout again.
- **A badge of the layout's own.** A place that was left empty is an answer too: here there is no badge.
- **A component made inside `Layout`.** `const Corner = () => …` is a new component at every draw. React takes the old menu away and starts a closed one.

## The whole solution

[[code-tabs]]
