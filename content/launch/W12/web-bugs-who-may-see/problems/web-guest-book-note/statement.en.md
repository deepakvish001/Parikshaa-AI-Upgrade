**Find why a guest's note can run code on the page and be rewritten by another guest, and repair it; every other answer must stay as it is.** The keeper of the guest book writes:

> On Sunday somebody left a note, "Nice stay". Since then, whoever opens the book sees a small broken picture at the top, and the browser's tab says "Free lunch". Their town reads `Pune<img src=x onerror="document.title='Free lunch'">`.
>
> And Anjali Deo's note "Quiet at last" now says "Too quiet, nothing to do here". Farhan from Room 3, who studies computers, grins and says he "tried something".

**How the app should work**

- What a guest writes, in any field, is shown letter for letter as text on the book's page `/` and the owner's album page `/print`, old notes too. `/api/notes` gives it just as written.
- `POST /api/notes` `{"town", "title", "text"}` from a signed-in guest answers `201` with the note.
- `PATCH /api/notes/:id` `{"title", "text"}` answers `200` with the note, `DELETE` there answers `204`. Both are only for the note's writer and the owner. Another guest gets `403`, someone not signed in `401`, an unknown note `404`.
- `/print` is only for the owner, else `403`.

To try: `Room 2` code `fern-26` (Anjali), `Room 3` code `moss-71` (Farhan), `Office` code `tea-1987` (Sheela). Fixed files: the style sheet and both data files.
