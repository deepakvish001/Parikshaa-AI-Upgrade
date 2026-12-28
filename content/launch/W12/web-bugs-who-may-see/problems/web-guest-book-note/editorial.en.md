## What I saw

I signed in as Room 5 and left a note with the same town. The tab said "Free lunch" at once. In the browser one sees only the damage, so I read the page as text (`curl` or "View source"). The town stood in it three times: once as `Pune&lt;img`, in the note itself, and twice as `Pune<img`, in a town button.

The same town, treated well in one place and not in the other. So the note was never the question; the question was **which place forgot**.

## The town that became a part of the page

`html.js` has `escape`, and the card uses it for every field. The button does not:

```js
const townButton = (town) => `<button type="button" data-town="${town}">${town}</button>`;
```

It is an easy slip. `townsOf(notes)` looks like a list of our own, yet every word in it was typed by a guest. The repair is `escape(town)` in both places of that line. The one in the attribute needs the quotes changed too: with only `<` and `>` replaced, a town like `Hampi" title="…` ends the attribute and starts a new one. Our `escape` does all five signs.

Then I searched for every other use of `townsOf`. There is one, in `print-page.js`, with the same slip. Nobody had complained, since only Sheela opens it. That is the worst place of all: the script would run with the owner's sign-in.

## The rule that always said yes

For Anjali's note I signed in as Farhan and sent `PATCH /api/notes/3`. The answer was `200`. The route does ask, and `rights.js` has the rule right:

```js
if (!mayChange(req.guestId, note)) return res.status(403).json({ error: "Not your note" });
```

But `mayChange` is `async`. What comes back is a promise, and a promise is an object, so it counts as true whatever it will hold later. `!mayChange(…)` is never true. The repair is `!(await mayChange(…))`, here and in the `DELETE` route, which had the same line.

## Why the short repairs fall short

- **Cleaning the text when it is saved** leaves Sunday's note in the book as harmful as before, and `Salem & Erode` is stored as `Salem &amp; Erode`, which the API then gives out.
- **Taking out script tags** would not have touched this note: there is none in it.
- **Mending only what was reported** leaves the print page and the Remove button open.

## Seeing it sooner

Keep one test guest called `<b>"Asha" & Co</b>` and look at every page with it. And for each rule that says no, have a test that expects the no: a check that always says yes passes every happy test.

## The whole solution

[[code-tabs]]
