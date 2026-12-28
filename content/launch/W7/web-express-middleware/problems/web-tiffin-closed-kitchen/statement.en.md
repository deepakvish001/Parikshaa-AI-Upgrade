At two in the afternoon the cooks of Annapurna Tiffins press "Close" on the tablet. The button works, but orders still come in. And the office app, when it asks for an address that does not exist, gets a page of HTML that it cannot read.

**In `server.js`, add both rules.** The routes that are there are right. The kitchen and its orders are in `kitchen.js`, which you cannot change.

**While the kitchen is closed**

| Request | Status | Answer |
|---|---|---|
| `POST /orders` | `503` | `{"error": "The kitchen is closed"}` |
| any `POST` below it, as `/orders/1/extra-roti` | `503` | the same error |
| all other routes | as before | as before |

A refused request changes nothing: no order is added and no roti. The `503` comes first, also for an order without a name and for `/orders/1/extra-dal`, which has no route. After `POST /kitchen/open` orders are taken again.

**For any other request that no route takes**, whatever its method, open or closed: `404` and `{"error": "Nothing at GET /menus?day=2"}`, with the method and the whole address as it came. The `404` that a route itself gives, `{"error": "No such order"}`, stays as it is.

**Example.** `POST /kitchen/close` answers `{"open": false}`. Then `POST /orders` with

```json
{"name": "Sameer Tambe", "rotis": 5}
```

gets `503`, and `GET /orders` still shows the old list.
