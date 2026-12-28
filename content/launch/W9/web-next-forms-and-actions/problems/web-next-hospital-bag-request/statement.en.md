Hospitals ask the camp for blood bags. On a weak network a phone sends the same form twice, and the camp packs twice. From now on each filled form carries a **key** of its own, and the server knows a key that it has seen.

Three files are yours:

- **`app/new/page.tsx`**: the form also sends a hidden field `key`. Each time somebody opens the form, the key is a new one that nobody else has.
- **`lib/request-bags.ts`**: `requestBags(key, hospital, bags)` keeps the request with `insertRequest` and gives it back. For a key seen before it keeps nothing and gives the request of that time, also when several come **at the same moment**.
- **`app/actions.ts`**: `sendRequest` reads `key`, `hospital` and `bags`, and goes to `/requests/` and the request's id. When the key or the hospital is empty, or `bags` is not a whole number from 1, nothing is kept and the person stays on the form.

`lib/store.ts` is like a database table with a unique index: `insertRequest` throws `SameKeyError` when the key is there already. Hospitals' computers use your function through `/api/requests`. On `/again` you can send any key as often as you like.

**Example.** On `/again`, send the key `k-77` with `Mission Hospital` and `3`: `/requests/2` opens. Send the same again: `/requests/2` opens once more, and `/` still lists two. The same words with a new key are a new request.
