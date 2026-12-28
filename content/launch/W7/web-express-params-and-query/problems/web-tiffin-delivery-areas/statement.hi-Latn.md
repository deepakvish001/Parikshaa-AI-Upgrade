Dopahar ko scooter start karne se pehle Santosh apne phone par Annapurna Tiffins ka delivery page kholta hai. Usme har area ka ek tick box hai. Wo apne raaste ke areas tick karta hai, aur page har tick ko address me daal deta hai: `/deliveries?area=Camp&area=Kothrud`. Server unhe dekhta hi nahi. Wo hamesha poore Pune ki saari deliveries bhej deta hai.

**`server.js` me `GET /deliveries` badlo**, taaki wo sirf maange hue areas bheje. Deliveries `deliveries.js` me hain, use aap badal nahi sakte. Har jawab ka status `200` hai, aur jawab poori deliveries ki list hai.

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
