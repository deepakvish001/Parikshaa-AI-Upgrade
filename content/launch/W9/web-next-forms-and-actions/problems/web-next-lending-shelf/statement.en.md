The hostel's lending shelf holds things that anyone may borrow. It has a page for people and a small API for the notice board's screen. Items are kept by `lib/store.ts`, which is ready.

**The page** (`app/page.tsx`, `app/actions.ts`) lists the items already. Add a form with the fields **Item** and **Place** and a button **Offer**. Its server action adds the item, and the list shows it without the page being loaded again. If either field is empty, or only spaces, nothing is added.

**The API** (`app/api/items/route.ts`):

- `GET /api/items` answers with every item. `GET /api/items?place=library` answers with the items of that place alone. Capital and small letters are the same.
- `POST /api/items` takes JSON such as `{"name": "Geometry box", "place": "Room 12"}`. It answers `201` with the new item, and the header `location` holds `/api/items/` and the item's id.
- If `name` or `place` is missing or empty, or the body is not JSON, it answers `400` with `{"error": "…"}` and adds nothing.
