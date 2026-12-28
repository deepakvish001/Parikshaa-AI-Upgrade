## The idea

A function can return only one value, and a component is a function. So its JSX needs one outermost tag, its root. Mostly a `<div>` or a `<section>` does the job. Here it does harm, because the columns of a `<dl>` with `display: grid` are given only to what lies **directly** inside it. For such places there is the fragment: a root that leaves no trace on the page.

## Step by step

**1. See why the card breaks.** With the starter, the browser gets this:

```html
<dl>
  <dt>Rooms</dt> <dd>...</dd>
  <div> <dt>Check-in</dt> <dd>...</dd> </div>
  <dt>Nearest bus stand</dt> <dd>...</dd>
</dl>
```

The `<div>` takes one place, in the first column. The next label moves into the second one, and every row after it is off.

**2. Put a fragment in place of the div.**

```jsx
<>
  <dt>Check-in</dt>
  <dd>From 12 noon</dd>
</>
```

Now both tags lie directly inside the `<dl>`, as if they were written there.

**3. Add the other two facts** inside the same fragment. It may hold as many tags as you like.

## Common mistakes

- **A `<div>` around the facts.** All the texts are there, but they stand below one another in one column.
- **A `<div>` with two columns of its own.** This looks nearly right. But its columns are as wide as its own labels, and `Nearest bus stand` outside is longer, so the texts do not start at one edge.
- **A second `<dl>`.** It is a wrapper like any other, and lands in one column too.
- **All labels in one `<dt>`.** Then there is one row, not three, and nobody can tell which time belongs to which label.

A fragment is not always better than a `<div>`. When the parts need a box, for a colour or a border, take a real tag.

## The whole solution

[[code-tabs]]
