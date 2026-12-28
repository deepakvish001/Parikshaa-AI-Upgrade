Dam ke control room me kuch notices apni baari ka intezaar nahi kar sakte. **`notices.js` me teen functions likho.** Har ek `fn` ko ek baar call karwata hai, par kabhi abhi wale code ke chalte-chalte nahi.

| Function | `fn` kab call hota hai |
|---|---|
| `atOnce(fn)` | Chalta hua code khatam hote hi, kisi bhi intezaar karte promise se pehle |
| `soon(fn)` | Intezaar karte promises ke saath ek hi line me: jo pehle aaya, wo pehle |
| `later(fn)` | Tabhi jab inme se koi intezaar me na bacha ho, promises ki chain chahe kitni bhi lambi ho |

Ek hi function ke do calls apna order rakhte hain. `later` ka notice khud bhi `atOnce` aur `soon` ke notices aur promises laga sakta hai: wo sab agle `later` notice se pehle aate hain. `atOnce` kabhi kisi promise ya `soon` notice ke andar se call nahi hota.

`main.js` `plan.txt` ki lines ek hi baar me karta hai: `now` turant print karta hai, `promise` ek `.then` me; `round` ek async function call karta hai jo print karta hai, await karta hai, aur phir print karta hai.

**Example.** Diya gaya `plan.txt`

```
later tea for the night shift
promise level noted
soon gate two checked
round Ravi
atOnce siren tested
now lamp on
```

ye print karta hai

```
Ravi sets out
lamp on
siren tested
level noted
gate two checked
Ravi is back
tea for the night shift
```
