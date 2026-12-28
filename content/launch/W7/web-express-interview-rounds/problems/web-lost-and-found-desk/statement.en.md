A college's lost and found desk moves from a notebook to a small API. The login and the list are done. **Finish `server.js`**: adding an item, claiming it, the log and the errors. `store.js` keeps the register (`load()` and `save(items)`); you cannot change it. The server listens on `process.env.PORT`.

**`POST /items`** `{"title": "Blue umbrella", "place": "Gate 2"}`, for staff alone:

- No login: `401` and `{"error": "Staff only"}`. `POST /login` gives a **signed** cookie `desk` with the value `staff`; one written by hand is not a login.
- `title` or `place` missing, or only spaces: `400` and `{"error": "..."}`, words your own.
- Else `201`, the header `Location: /items/1`, and the item. Ids go 1, 2, 3…

```json
{"id": 1, "title": "Blue umbrella", "place": "Gate 2", "claimedBy": null}
```

**`POST /items/:id/claim`** `{"name": "Meera"}`, for anyone:

- `200` and the item, `claimedBy` now `"Meera"`.
- `409` if claimed already, `404` if there is no such item, `400` without a name.
- Two people may press Claim **at the same moment**. Only one gets the item.

**For every request**

- One line in the log when it is answered: method, address, status, as in `POST /login 204`. Never the pin.
- A body that is not JSON: `400` and `{"error": "The body is not JSON"}`. The server goes on.

After a restart the items are still there. You may use `express`, `zod` and `cookie-parser`.
