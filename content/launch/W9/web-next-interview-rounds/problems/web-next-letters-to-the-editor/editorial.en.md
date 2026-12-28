## First, draw two boxes

Before any code, a strong candidate draws the screen and asks one question of each part: what must live on when the address changes? The list must: typed text, scroll place. The letter must not. Say it aloud, because the files follow from it.

- A layout stays in its place while only the part below it changes. So the list goes into `app/letters/layout.tsx`.
- The page is what changes: a hint, or one letter.

If each page draws its own list, the screen looks the same at first. Then somebody types `savita`, opens a letter, and the field is empty.

A good question at this point: "Should the typed text be in the address?" Here the desk says no. If yes, all links would have to carry it.

## The mark

A layout on the server is not drawn again from letter to letter, and it never gets the id of a page below it. The next idea is to remember which link was pressed. It works until someone presses **Back**, or opens the address from a message. The address already knows the answer, so the list reads it with `useParams` (or `useSelectedLayoutSegment`). Do not store what you can read.

## The unknown letter

`notFound()` gives the status 404 and looks for the nearest `not-found.tsx`. In the folder of the letter, that file is drawn inside the layout, so the list stays. If only the site has one, the whole desk disappears. A page that just writes "No such letter" looks right too, but it answers 200, and search engines keep the dead address.

## Focus

After a click on a `<Link>` the focus stays on the link. A reader who sees the page notices the new letter; a screen reader says nothing. The heading takes the focus when it appears. It needs `tabIndex={-1}`: a script can focus it, the Tab key passes by. Test it with the keyboard alone.

## The phone

Hide with CSS, by the address and the width. If you take the list off the page instead, its state goes too, and `All letters` brings back an empty field. `display: none` also hides the list from a screen reader, which is right here. Keep the `<h1>` outside both boxes, so that no page is without it.

[[code-tabs]]

## What comes next

Tell the interviewer what you left out. The list gets only id, title and writer: props of a client component are sent to the browser, and with 5,000 letters the texts would weigh a lot. Then the search belongs on the server. In our solution the heading also takes the focus when a letter is opened by its address; one could leave the focus alone there. With more time: a test that opens a letter, goes back and looks at the field.
