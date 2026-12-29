**In `index.html`, write the right `alt` for all 8 pictures.** They are of three kinds:

- **Only for beauty.** The two pictures with class `border`, and the three with class `icon` (the words beside them already say it). A screen reader must pass over them: `alt=""`.
- **The only place of a fact.** The picture with class `poster`. Its `alt` must hold everything written on it: `Nandpur Mela`, `14 to 16 January`, `School ground` and `Entry free`.
- **The only thing inside a link.** Here the `alt` is the name of the link, so it says where the link goes. For the link to `#way`: `Way to the mela`. For the link to `#programme`: `Mela programme`.

Rules:

- Every `<img>` has an `alt`. A left out `alt` is not the same as an empty one.
- Put the words in `alt`, not in `title` or `aria-label`.
- Do not change the other text or the links.

Example: the first line of the list is then heard as "Open from 10 am to 9 pm", with nothing before it.
