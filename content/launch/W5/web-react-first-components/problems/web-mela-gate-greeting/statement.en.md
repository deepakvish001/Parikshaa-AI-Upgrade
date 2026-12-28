The mela at Phoolpur has two gates. Somebody has written a greeting for them in `gates.jsx`, and the East gate even uses it. Still nobody sees it: there is an empty place under the name of the gate. **Make the greeting show at the East gate, then use it at the West gate too, in `gates.jsx`.** The other files are fixed.

A component is used like a tag: `<Card />` puts on the page what the function `Card` returns. The `/` closes the tag at once, as there is nothing inside it.

There is one rule for the name: **it starts with a capital letter**, in the function and in the tag. A tag with a small first letter is taken for a tag of HTML, like `<p>`. HTML has no tag called `greeting`, so the browser shows nothing for it.

When you are done, each gate has three things, from top to bottom:

1. its name, `East gate` or `West gate`
2. the greeting, `Welcome to the mela!`
3. the line that shows the way, as it is now

**Example.** At the West gate, `Welcome to the mela!` stands between `West gate` and `This way to the bangles, the toys and the parking`.
