## Idea

`?` ke baad jo hai wo query hai, aur Express use padh kar `req.query` me rakh deta hai. Wahan kya milega, ye bhejne wala tay karta hai:

| Address | `req.query.area` |
|---|---|
| `area` hai hi nahi | `undefined` |
| `?area=` | `""` |
| `?area=Camp` | `"Camp"`, ek text |
| `?area=Camp&area=Aundh` | `["Camp", "Aundh"]`, ek list |

Ek sawaal ki chaar shaklein. Pehle unhe ek shakl me laao, yaani naamon ki list, phir baaki kaam ek line ka hai.

## Ek-ek kadam

**1. Hamesha list banao.** `[x].flat()` list ko waisa hi rehne deta hai aur akeli value ko list me daal deta hai. `filter(Boolean)` `undefined` aur khaali text ko nikaal deta hai:

```js
const areas = [req.query.area].flat().filter(Boolean);
```

**2. Koi naam na bache** to matlab kuch maanga hi nahi gaya: sab bhejo.

**3. Deliveries ko filter karo, naamon ko nahi.** Aap `deliveries` par ek hi baar chalte ho, isliye kram wahi rehta hai aur kuch do baar nahi aata.

Space ke liye kuch nahi karna: Express `%20` aur `+` ko pehle hi space bana chuka hai.

## Aam galtiyan

- **`d.area === req.query.area`.** Ek tick ke liye sahi hai. Do tick par text ko list se compare kiya jaata hai, aur kisi ko dabba nahi milta.
- **Jo bhi aaye uspar `req.query.area.includes(d.area)`.** `includes` list me bhi hai aur text me bhi, par text me wo ek tukda dhoondhta hai. `"Aundh Road".includes("Aundh")` true hai, isliye Aundh bhi saath aa jaata hai.
- **Khaali list par `404`.** Sawaal theek tha. Jawab hai: aaj kuch nahi.
- **Sirf `undefined` ko dekhna.** Form `?area=` bhi bhejta hai, aur `""` naam ka koi area nahi hai.

## Poora solution

[[code-tabs]]
