**In `style.css`, put four things right in every `.recipe` card, also one added later.** The locked `base.css` ends with a kit that gives all links, buttons and quotes one look.

- **Links in a card** have the colour of the words around them. They stay underlined.
- **Buttons in a card** have the card's text colour, font family and font size.
- **The line `.place`** ignores its slanted, spaced, capital-letter header: `font-style`, `letter-spacing` and `text-transform` go back to the value CSS itself starts with.
- **The quote `.words`** loses the kit's `color`, `font-family`, `background-color`, `border` and `padding`. It reads like the steps above it, with no box. It stays a block, `16px` below them.

Links and buttons outside a card keep the kit's look.

**What you need.** Three values any property accepts:

- `inherit`: take the parent's value.
- `initial`: take the value CSS starts with.
- `unset`: properties that flow down from parent to child by nature (text colour, font) act as `inherit`; others (border, padding, background) as `initial`.

**Example.** In Nani's card the link "long soak" turns `rgb(122, 30, 22)`, like its sentence.
