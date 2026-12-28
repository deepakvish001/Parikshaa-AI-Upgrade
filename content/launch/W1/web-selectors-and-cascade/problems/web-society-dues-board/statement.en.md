Shanti Kunj Society shows its dues on one board. A tick in a flat's box means "paid". **Write the four missing rules in `style.css`.**

Four helpers can stand inside a selector. X and Y are any selectors:

- `:not(X)`: is not X.
- `:is(X, Y)`: is X or Y.
- `:where(X, Y)`: the same, but it adds no weight, so a rule with one class wins against it.
- `:has(X)`: has an X somewhere inside.

`:checked` is a ticked box.

1. **Lived in.** Each `.flat` that is not `.vacant` gets `background-color: rgb(255, 255, 255)`. Vacant flats keep their look.
2. **Paid.** While its box is ticked, a `.flat` gets `background-color: rgb(214, 238, 221)` instead, and its `.due` gets `text-decoration: line-through`. Without the tick it is white again. Write this below rule 1: at equal weight, the later rule wins.
3. **Headings.** The `h2` in `.wing`, `.notice` and `.help` gets `color: rgb(150, 48, 22)`. The `h2` at the top of the page stays as it is.
4. **Links.** Links inside `.board` get `color: rgb(11, 87, 130)`. But `.pay` and `.receipt` keep the colours that `base.css` gives them with one class each. Links outside the board do not change.

"Show wing C" adds more flats; the rules hold there too. Example: tick `A-102`, and only that flat turns green.
