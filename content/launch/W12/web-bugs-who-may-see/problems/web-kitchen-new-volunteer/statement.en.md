**Raghunath Shastri, trustee, Shri Annakshetra kitchen, Wai:**

"On Monday, 9 November, a boy named Kunal joined through our page. By evening he was telling everyone how much rice we have: he had opened the store-room ledger, which only our storekeeper, Sulochana-tai, may see. The register called him a storekeeper. She never made him one, and the joining form does not even ask for a role!

While looking into it I saw one more thing. What `/api/volunteers` sends has long rows of letters and digits beside each name. Why should every volunteer get those? I have struck Kunal off; he will join again."

**How the app should work**

- `POST /api/volunteers` `{"name", "phone", "days", "password"}` joins: `201`. Everyone starts as `volunteer`.
- `PATCH /api/me` changes your own `name`, `phone` or `days`: `200`. In both, anything else that is sent is ignored, not refused.
- Only a storekeeper changes a role: `PUT /api/volunteers/2/role` `{"role": "storekeeper"}`, and only a storekeeper reads `GET /api/ledger`. Others get `403`.
- Wherever a volunteer is sent out, it is exactly `id`, `name`, `phone`, `days`, `role`: in the list, in `GET /api/me`, and in the answers to joining, signing in and every change.
- `POST /api/sign-in` `{"phone": "9800000101", "password": "brass-lamp"}` is Sulochana. Devdatta is `9800000102`, `sunday-rotis`.

`data/` and `public/style.css` are fixed: the kitchen's own records, and the look of the page. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
