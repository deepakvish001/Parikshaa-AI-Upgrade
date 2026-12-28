## Idea

`saveDraw` aapko result nahi deta. Wo ek **promise** deta hai: "kaisa raha, ye baad me bataunga." Koi uska intezaar na kare to do cheezein kho jaati hain. Jawab draw ke book me jaane se pehle hi nikal jaata hai. Aur book mana kare to error kisi tak nahi pahunchta. Node aise error ko jaane nahi deta: wo poora process khatam kar deta hai, aur baaki sab callers ka kaam bhi kat jaata hai.

Isliye niyam chhota sa hai: **har promise par await ho, ya use aise kisi ko de do jo uska await kare.**

## Ek-ek kadam

**1. Akela draw.** `await` ke bina jawab tabhi chala jaata hai jab book ne kuch likha bhi nahi. Isliye pehle intezaar karo:

```js
app.post("/draws", async (req, res) => {
  await saveDraw(req.body);
  res.status(201).json(req.body);
});
```

Promise reject ho to `await` throw karta hai, `201` wali line tak baat pahunchti hi nahi, aur khud route ka promise reject ho jaata hai.

**2. `try` ki zaroorat nahi.** Express 5 us promise par nazar rakhta hai jo route deta hai. Wo reject ho to Express aapki taraf se `next(error)` call karta hai, aur file ka aakhri function `500` bhejta hai. Isiliye `GET /draws/:heat` me bhi `try` nahi hai. (Express 4 aisa nahi karta tha. Net par bahut si salah ab bhi usi ke liye likhi hai.)

**3. List.** `saveAll` sahi lagta hai, kyunki usme `await` hai. Par wo `await` andar wale chhote function ka hai. `forEach` use har draw ke liye call karta hai, har baar ek promise paata hai aur use phenk deta hai. Seedha loop intezaar karta hai:

```js
for (const draw of draws) await saveDraw(draw);
```

Draws ek ke baad ek likhe jaate hain, aur pehle inkaar par loop ruk jaata hai. Agar unhe saath-saath likhna chalta ho, to ye jaldi hota hai:

```js
await Promise.all(draws.map((draw) => saveDraw(draw)));
```

Ek bhi reject hua to `Promise.all` turant reject ho jaata hai. Is problem me dono chalte hain.

## Aam galtiyan

- **`await draws.map(…)`.** `map` promises ki list deta hai, aur list khud promise nahi hoti. `await` ke paas intezaar karne ko kuch hota hi nahi.
- **`Promise.allSettled`, aur result dekhna hi nahi.** Kisi draw ko mana ho, tab bhi ye reject nahi hota. Har promise ki ek report deta hai, aur wo aapko padhni hoti hai.
- **Aisa `try` aur `catch` jo sirf log me likhta hai.** Error pakda gaya, function aage badh gaya, aur caller ne `201` suna. `catch` ko jawab bhi tay karna hota hai.
- **Pehle jawab, phir save.** Tab status bas ek andaaza hai. Error aane par kuch wapas nahi liya ja sakta.

Kaam par `typescript-eslint` package ka ESLint niyam `no-floating-promises` aise promises dhoondh deta hai jinka koi intezaar nahi karta.

## Poora solution

[[code-tabs]]
