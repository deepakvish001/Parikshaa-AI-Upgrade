**`server.js` me `GET /deliveries` badlo** taaki wo sirf maange gaye areas bheje, jaise `/deliveries?area=Camp&area=Kothrud` me. Abhi wo hamesha saari deliveries bhejta hai. Deliveries `deliveries.js` me hain, use badal nahi sakte. Har jawab ka status `200` hai aur wo poori deliveries ki list hai.

| Address | List |
|---|---|
| `/deliveries` | saari deliveries |
| `/deliveries?area=` | saari: khaali `area` matlab diya hi nahi |
| `/deliveries?area=Camp` | Camp wali |
| `/deliveries?area=Camp&area=Kothrud` | dono areas ki, aur zyada areas hon to bhi aise hi |
| `/deliveries?area=Hadapsar`, jahan aaj kuch nahi jaata | `[]` |

- List `deliveries.js` ke kram me rehti hai, address me kram chahe jo ho. Koi delivery do baar nahi aati, area do baar aaye tab bhi.
- Naam poora match hona chahiye, har letter waisa hi: Aundh aur Aundh Road do alag areas hain, aur `camp` koi area nahi.
- Naam ka space `%20` ban kar bhi aa sakta hai aur `+` ban kar bhi.

**Example.** `GET /deliveries?area=Kothrud` ka jawab:

```json
[{"id": 45, "area": "Kothrud", "customer": "Meera Joshi", "dabbas": 4}]
```

`process.env.PORT` par sunne wali line pehle se likhi hai.
