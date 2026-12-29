**Finish `components/care-tips.tsx` so that the button under each fabric shows and hides its washing tips.** Today nothing happens on a press. The page is ready and gives the component a `name` and a list of `tips`.

In Next.js a component runs **on the server** unless you say otherwise. The server makes the HTML and sends it. The component's code stays behind, so in the browser nobody hears a click or remembers anything: no `onClick`, no `useState`.

A file whose first line is `"use client"` is different. Its components are sent to the browser too, and there clicks and state work as in plain React.

**Rules**

- At first the tips cannot be seen, and the button says `Show care tips for Chanderi` (with the fabric's own name).
- A click shows all the tips of that fabric, each in its own `<li>`. The button now says `Hide care tips for Chanderi`.
- The next click hides them again, and the button says `Show …` once more.
- Each fabric opens and closes by itself. Two can be open together.

**Example.** Press `Show care tips for Chanderi`: `Wash by hand in cold water.` and `Dry it in the shade.` appear. The other two fabrics stay as they are.

`app/globals.css` has the classes `tips-button` for the button and `tips` for the list.
