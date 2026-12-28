## Idea

Hamare address par request koi bhi bhej sakta hai, isliye webhook do sawaal poochta hai. **Ye kisne likha?** Iska jawab signature deta hai: use wahi bana sakta hai jiske paas secret hai. **Kya ye main pehle kar chuka hoon?** Iska jawab event ka `id` deta hai, agar use dhyan se use karein.

## Ek-ek kadam

**1. Bytes sambhal kar rakho.** `express.json()` body padh kar hame object deta hai. Us object ka `JSON.stringify` aksar **wahi text nahi** hota: space chale jaate hain, `30.0` `30` ban jaata hai. Isliye body raw lo, sirf isi route par:

```js
payments.post("/payments/events", express.raw({ type: "*/*" }), handler);
```

Ab `req.body` ek `Buffer` hai. Signature usi ka banao, aur jaanch ke baad hi use `JSON.parse` se padho.

**2. Surakshit compare.** `===` pehle galat letter par ruk sakta hai, aur usme laga waqt sahi signature ke baare me kuch bata deta hai. `timingSafeEqual` saare bytes dekhta hai, par lambai alag ho to **throw** karta hai. Pehle lambai compare karo.

**3. Time.** Wo bhi sign hua hai, isliye purane message par koi naya time nahi laga sakta. Wahan seconds, yahan milliseconds: dono ko ek unit me lao.

**4. Ek hi baar.** Kaam ka **promise** event ke id ke naam par rakho, kisi bhi `await` se pehle:

```js
if (!done.has(id)) done.set(id, addDays(pass, days));
await done.get(id);
```

Usi pal aayi doosri delivery ko promise mil jaata hai aur wo usi kaam ka intezaar karti hai. Kaam fail ho to id wapas nikaal do, warna pass ka paisa diya ja chuka hai aur din kabhi nahi aate.

## Aam galtiyan

- **`JSON.stringify(req.body)`.** Apne tests me chalta hai, aur pehle hi aise sender par toot jaata hai jo ek space likhta hai.
- **Kaam ke baad id likhna.** Ek saath aaye do, dono ko kuch nahi milta, aur din do baar jud jaate hain.
- **Pehle likhna, aur error ke baad wahin chhod dena.** Agli koshish ko `200` milta hai, aur hua kuch nahi.
- **Lambai na dekhna.** Chhota signature `401` ke badle `500` deta hai.

Kaam par ids database me rehte hain, unique index ke saath, aur usi transaction me likhe jaate hain jisme din: tab restart se kuch nahi badalta.

## Poora solution

[[code-tabs]]
