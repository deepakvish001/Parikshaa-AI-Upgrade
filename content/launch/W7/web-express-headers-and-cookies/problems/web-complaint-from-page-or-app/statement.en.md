The city buses of Bhopal have one complaint box and two kinds of callers: people with the form on our page, and our phone app, which sends JSON. Both use the same addresses. **Finish `server.js`.** You cannot change the box (`complaints.js`) and the pages (`pages.js`).

**`POST /complaints`** with `bus` and `text`:

- A **form** (as a browser sends it): `303` and `Location: /complaints/1`; the browser goes on to that address.
- **JSON**: `201`, `Location: /complaints/1`, and the complaint.
- `bus` or `text` missing, or only spaces: `400`, and nothing is kept.

**`GET /complaints/:id`** sends what the caller asks for in `Accept`:

- HTML wanted more: `200` and `complaintPage(…)`.
- JSON wanted more, or anything will do (`*/*`): `200` and the complaint.
- Neither is wanted: `406`. No such complaint: always `404`.

**The words in the page.** `complaintPage` puts `bus` and `text` into the HTML as they are. People may write anything, `<script>` too, and must see it as plain words. So in the page `&` `<` `>` `"` `'` become `&amp;` `&lt;` `&gt;` `&quot;` `&#39;`. The JSON has the words just as they were written:

```json
{"id": 1, "bus": "SR-8", "text": "Driver didn't stop & wait"}
```

In the page: `Driver didn&#39;t stop &amp; wait`.

The body of a `400`, `404` or `406` is `{"error": "..."}`, words your own. The server listens on `process.env.PORT`. You may use `express`.
