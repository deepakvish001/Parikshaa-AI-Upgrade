A college's lost and found desk moves from a notebook to a small API. The login and the list are done. **Finish `server.js`**: adding an item, claiming it, the log and the errors. The register is kept by `store.js` (`load()` and `save(items)`), which you cannot change. The server listens on `process.env.PORT`.

**`POST /items`** `{"title": "Blue umbrella", "place": "Gate 2"}`, for staff alone:

- Without a login: `401` and `{"error": "Staff only"}`. `POST /login` gives a **signed** cookie `desk` with the value `staff`; a cookie that someone wrote by hand is not a login.
- `title` or `place` is missing, or only spaces: `400` and `{"error": "..."}` with words of your own.
- Else `201`, the header `Location: /items/1`, and the item: `{"id": 1, "title": "Blue umbrella", "place": "Gate 2", "claimedBy": null}`. Ids go 1, 2, 3…

**`POST /items/:id/claim`** `{"name": "Meera"}`, for anyone:

- `200` and the item, with `claimedBy` now `"Meera"`.
- `409` if it is claimed already, `404` if there is no such item, `400` without a name.
- Two people may press Claim **at the same moment**. Only one may get the item.

**For every request**

- One line in the log when it is answered: method, address, status, as in `POST /login 204`. The pin must never be in the log.
- A body that is not JSON gets `400` and `{"error": "The body is not JSON"}`, and the server goes on.

The items must still be there after the server is restarted. You may use `express`, `zod` and `cookie-parser`.
