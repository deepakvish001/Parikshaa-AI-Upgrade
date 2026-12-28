The college library shows its study rooms on a page. The rooms are read on the server, by `getRooms()` in `lib/rooms.ts`. Readers then narrow the list in the browser.

Finish `app/page.tsx` and `components/room-finder.tsx`:

- Every room is one `<li>`, in the order of `getRooms()`, written like `Ganga: floor 1, 4 seats, free`. A room that is not free ends with `taken`.
- A text field with the label **Room name** keeps the rooms whose name has the typed letters. Capital and small letters are the same, and spaces at the ends do not count.
- A checkbox with the label **Only free rooms** hides the taken ones. Both filters work together.
- When nothing is left, show `No room found` and no list item.
- The rooms must already be in the HTML that the server sends.
- `doorCode` is for the staff. It must not reach the browser in any form.
