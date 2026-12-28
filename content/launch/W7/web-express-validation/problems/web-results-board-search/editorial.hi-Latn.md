## Idea

Query me na number hote hain, na date. Usme **text** hote hain. Isliye do kadam hain, aur unka kram maayne rakhta hai: pehle poocho ki text sahi likha hai ya nahi, phir use number banao. Pehle number bana diya to galti kisi ke dekhne se pehle hi gayab ho jaati hai.

## Ek-ek kadam

**1. `req.query` me kya hota hai.**

| Address | `req.query.minAge` |
|---|---|
| `/results` | `undefined` |
| `/results?minAge=15` | `"15"` |
| `/results?minAge=` | `""` |
| `/results?minAge=12&minAge=15` | `["12", "15"]` |

**2. Seedha `Number` kyun nahi?** Kyunki wo zaroorat se zyada narm hai: `Number("")` 0 hai aur `Number("1e1")` 10 hai. `z.coerce.number()` andar yahi `Number` use karta hai, isliye wahi jhatke deta hai. `Number.parseInt("12abc", 10)` ki narmi alag tarah ki hai: wo 12 deta hai.

```js
const wholeNumber = z.string().regex(/^[0-9]+$/).transform(Number);
```

Naam do baar aaye to list banti hai, aur `z.string()` list ko mana kar deta hai. Pattern ko ek ya zyada digit chahiye aur kuch nahi, isliye khaali text, `-3` aur `4.5` bahar ho jaate hain. Uske baad hi `transform` number banata hai.

**3. Calendar ka asli din.** "Chaar digit, do, do" wala pattern `2026-02-30` par bhi fit hota hai. `new Date("2026-02-30")` bhi shikayat nahi karta: Node me wo 2 March ban jaata hai. `z.iso.date()` har mahine ki lambai aur leap year jaanta hai.

Date text hi rehti hai. `YYYY-MM-DD` roop me texts ka kram hi dinon ka kram hai, isliye `r.date >= from` aur `r.date <= to` sahi hain, dono din shaamil.

**4. Filter.** Ye poocho ki parameter bheja gaya tha ya nahi, ye nahi ki wo "true" hai ya nahi:

```js
maxPoints === undefined || r.points <= maxPoints
```

## Aam galtiyan

- **Number par `if (maxPoints)`.** 0 ko false gina jaata hai, isliye 0 points ki search sabko dikha deti hai.
- **Khaali value ko "koi filter nahi" maan lena.** Kuch APIs aisa tay karti hain, aur kar sakti hain. Yahan statement ne tay kiya hai: ye galti hai, aur bhejne wale ko pata chalna chahiye.
- **List ko bhool jaana.** `Number(["12"])` bhi 12 hi hota hai. Saaf kaho ki ek text chahiye.
- **Galat sawaal par khaali board.** "Koi fit nahi hota" aur "main samjha nahi" do alag jawab hain: `200` ke saath `[]`, aur `400`.

## Poora solution

[[code-tabs]]
