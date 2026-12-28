Anand Juice Corner has a new wooden board. The small plank with the opening hours is painted, but the big sign above it is still empty. **Write what the component `ShopSign` in `board.jsx` puts on the big sign.** The other files are fixed.

This is all you need to know about React here:

- A component is a function that gives back a piece of the page.
- The tags after its `return` are called JSX, and they look like HTML.
- `main.jsx` puts both components on the page. It is given, you need not read it.

`OpeningHours`, in the same file, is finished. See how its tags stand inside the `<section>`, and leave it as it is.

Now write three tags inside the `<section className="sign">` of `ShopSign`, in this order. Close each tag, as in HTML.

1. An `<h1>`: `Anand Juice Corner`
2. A `<p>`: `Sugarcane juice, ₹30 a glass`
3. Another `<p>`: `Mosambi juice, ₹50 a glass`

**Example.** `OpeningHours` returns `<p>8 am to 9 pm</p>`, so the small plank says 8 am to 9 pm. In the same way, your `<h1>` makes the big sign say Anand Juice Corner.
