The club has guests who think in miles. The page has two buttons for that, and their action in `app/actions.ts` keeps the choice in a cookie with the name `unit`. But nobody reads the cookie. And the app on the watch, which has no page and no buttons, has no way to choose at all.

**Finish `lib/unit.ts` and `app/api/unit/route.ts`.** The page, its action and `/api/treks` are ready; both ask `unitForVisitor()`.

**`unitForVisitor()`** gives `"km"` or `"mi"` for whoever sent the request:

1. If the cookie `unit` holds `km` or `mi`, that is the answer. Anything else in it does not count.
2. Otherwise the header `accept-language` decides. If its **first** language is `en-US`, as in `en-US,en;q=0.9`, the answer is `mi`.
3. Otherwise `km`.

**`/api/unit`** is for the watch:

- `PUT` with `{"unit": "mi"}` or `{"unit": "km"}` answers 200 with the same JSON and sets the cookie `unit`: for the whole site (`Path=/`), for 365 days (`Max-Age=31536000`), and `HttpOnly`.
- `PUT` with anything else, also with a body that is not JSON, answers 400 with `{"error": "…"}` and sets no cookie.
- `DELETE` answers 204 without a body, and the choice is forgotten.
