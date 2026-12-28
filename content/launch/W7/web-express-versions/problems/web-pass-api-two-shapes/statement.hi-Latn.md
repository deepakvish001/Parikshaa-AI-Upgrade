Pune ke bus pass ke liye nayi API aa rahi hai, `/v2`. Purane phone `/v1` par hi rahenge, aur unke liye kuch badalna nahi chahiye. Aaj `/v1` apne pass khud rakhta hai. **`server.js` dobara likho**, taaki dono version `passes.js` par chalein. Pass wahi rakhta aur jaanchta hai. Us file ko aap badal nahi sakte.

Ek hi pass, `/v1` me aur `/v2` me:

```json
{"id": 1, "name": "Asha Kale", "zone": "A", "price": 450, "active": true}
```

```json
{"id": 1, "holder": "Asha Kale", "zones": ["A"], "pricePaise": 45000, "status": "active"}
```

| Dono version me | Jawab |
|---|---|
| `POST /passes` | `201` aur pass |
| `GET /passes` | `200` aur saare pass ki list |
| `GET /passes/:id` | `200` aur pass |

`POST` me apne hi version ke fields aate hain, `id` aur `active` ya `status` ke bina. Ek version me bana pass doosre me bhi dikhta hai.

`POST /v2/passes/:id/pause` sirf `/v2` me hai: `200` aur pass, jo ab `"paused"` hai. `/v1` me uska `"active": false` hota hai. Jis pass me ek se zyada zone hain, uska `/v1` me `"zone": "MANY"` hota hai.

**Errors**, "No such pass" ke liye:

- `/v1`: `{"error": "No such pass"}`
- `/v2`: `{"error": {"code": "not_found", "message": "No such pass"}}`

`passes.js` `not_found` (`404`) aur `bad_pass` (`400`) throw karta hai, aur bhejne wala message bhi deta hai. Jo body JSON nahi hai use `400`, code `bad_json`, message `The body is not JSON`.

Server `process.env.PORT` par sunta hai. Aap `express` use kar sakte hain.
