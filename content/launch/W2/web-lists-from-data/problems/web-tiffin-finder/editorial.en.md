## The idea

What the page shows depends on two things only: the text in the search field and the tick in the box. So keep one function, `render`, that looks at both and draws the list from zero. Nobody has to know what was on the page before.

## Step by step

**1. Decide what matches.** Both rules sit in one place, so they always hold together:

```js
function matching(words) {
  return TIFFINS.filter((tiffin) =>
    tiffin.name.toLowerCase().includes(words.toLowerCase()) &&
    (tiffin.veg || !veg.checked));
}
```

Every name `includes("")`, so an empty search needs no special case. The last line reads: "it is veg, or we do not care".

**2. Draw the rows.** Make an `<li>` for each tiffin with `createElement`, and swap them in:

```js
list.replaceChildren(...found.map(rowOf));
```

`replaceChildren` removes the old rows and puts in the new ones in one go. With an empty list it just removes them.

**3. Say what happened.** The line above has three forms: none, one, many. Without the "none" form, an empty list looks like a page that broke.

**4. Listen, and draw once at the start.**

```js
search.addEventListener("input", render);
veg.addEventListener("change", render);
render();
```

The last call is easy to forget. Without it the page is empty until the first key.

## Common mistakes

- **Adding without removing.** With `append` alone the list grows with each key, and the same tiffin is there five times.
- **Two filters in two places.** If the box has its own code, it forgets the search, and the search forgets the box.
- **Making only one side small.** `"Rajma"` does not contain `"rajma"`. Both sides need `toLowerCase()`.
- **`innerHTML` for typed text.** If someone types `<b>hi</b>`, the tags vanish and the text turns bold. On a real site the same hole lets a stranger run a script. Use `textContent` for everything that came from a person.

## The whole solution

[[code-tabs]]
