Nandpur village made a colourful page for its mela. Asha's grandfather listens to it with a screen reader. He hears "border.svg, icon of a clock, map.svg", but never the date. **In `index.html`, write the right `alt` for all 8 pictures.** The pictures are of three kinds:

- **Only for beauty.** The two pictures with the class `border`, and the three with the class `icon` (the words beside them already say it). These should be passed over in silence: `alt=""`.
- **The only place of a fact.** The picture with the class `poster`. Its `alt` must hold everything written on it: `Nandpur Mela`, `14 to 16 January`, `School ground` and `Entry free`.
- **The only thing inside a link.** Here the `alt` is the name of the link, so it says where the link goes. For the link to `#way`: `Way to the mela`. For the link to `#programme`: `Mela programme`.

Rules:

- Every `<img>` has an `alt`. An `alt` that is left out is not the same as an empty one.
- Put the words in `alt`, not in `title` or `aria-label`.
- Do not change the other text or the links.

Example: the first line of the list is then heard as "Open from 10 am to 9 pm", with nothing before it.
