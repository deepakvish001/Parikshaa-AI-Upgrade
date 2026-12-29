**Finish `lib/unit.ts` and `app/api/unit/route.ts` so that each visitor gets distances in km or miles.** The page has two buttons whose action in `app/actions.ts` keeps the choice in a cookie named `unit`, but nobody reads it, and the watch app has no way to choose. The page, its action and `/api/treks` are ready; both ask `unitForVisitor()`.

**`unitForVisitor()`** gives `"km"` or `"mi"` for whoever sent the request:

1. If the cookie `unit` holds `km` or `mi`, that is the answer. Anything else in it does not count.
2. Otherwise the header `accept-language` decides. If its **first** language is `en-US`, as in `en-US,en;q=0.9`, the answer is `mi`.
3. Otherwise `km`.

**`/api/unit`** is for the watch:

- `PUT` with `{"unit": "mi"}` or `{"unit": "km"}` answers 200 with the same JSON and sets the cookie `unit`: for the whole site (`Path=/`), for 365 days (`Max-Age=31536000`), and `HttpOnly`.
- `PUT` with anything else, also a body that is not JSON, answers 400 with `{"error": "…"}` and sets no cookie.
- `DELETE` answers 204 without a body, and the choice is forgotten.
