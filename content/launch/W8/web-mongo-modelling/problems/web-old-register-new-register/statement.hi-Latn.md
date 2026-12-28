Shop ke register, yaani collection `jobs`, me do shapes hain. Purana program text likhta tha; naya form fields likhta hai:

```json
{"no": "J-101", "customer": "Asha Pawar, 9820011223", "item": "mixer 750W"}
{"no": "J-103", "v": 2, "customer": {"name": "Lalthanmawia Sailo", "phone": "9862012345"}, "gadget": {"kind": "mixer", "watts": 500}}
```

Inhe badalte waqt shop band nahi ho sakti. **`store.js` likho** taaki dono saath-saath chalein. `old.js` me `await readOld(job)` purane job ka `{customer, gadget}` deta hai; item kisi se na padha jaaye, jaise `"radio"`, to `gadget` `null` hota hai. Isme thoda waqt lagta hai.

| Request | Jawab |
|---|---|
| `GET /jobs/:no` | job, ya `404` |
| `GET /jobs?kind=mixer&minWatts=500` | us kind ke saare jobs, `no` se; `minWatts` na bhi ho sakta hai |
| `POST /jobs` | `201` aur job; gadget sahi na ho: `400`, kuch nahi likha jaata |
| `PUT /jobs/:no/phone` `{"phone"}` | job; `404`; item padha na jaaye to `409` |
| `POST /move?limit=2` | `{"moved": 2, "left": 5}` |

- Jawab me job `{no, customer, gadget}` hai, **naye** shape me, chahe database me kuch bhi ho. Dono `GET` ek hi chakkar lagate hain.
- Gadget ya to `{"kind": "mixer", "watts"}` hai (0 se bada poora number) ya `{"kind": "phone", "imei"}` (15 digits ka text).
- `POST` aur `PUT` ke baad job naye shape me hota hai: `v: 2`, `item` nahi.
- Ek move `limit` purane jobs ko naya karta hai, ya jitne padhe ja sakein. Jo padhe na jaayein wo waise hi rehte hain aur kisi ko nahi rokte. `left` me bache hue saare purane jobs hain. Baaki fields, jaise `note`, rehti hain.
- Move baar-baar chalta hai, do ek saath bhi, jab log kaam kar rahe hon. **Badla hua phone kabhi khona nahi chahiye.**
