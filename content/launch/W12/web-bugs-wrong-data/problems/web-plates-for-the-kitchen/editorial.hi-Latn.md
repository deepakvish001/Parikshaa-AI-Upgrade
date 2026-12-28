## Humne kya dekha

Salim 10 me 5 jodta hai aur 105 milta hai. Imran 250 me 5 jodta hai aur 255 milta hai. Dono requests saath-saath rakhte hain:

```
POST /api/functions/1/more   {"plates":"5"}   200   … "plates":"105"
POST /api/functions/5/more   {"plates":5}     200   … "plates":255
```

Fark ek chhota sa hai: quote marks. Page `"5"` bhejta hai, jo text hai. Phone `5` bhejta hai, jo number hai. Jawab me bhi dikhta hai: `"105"` par bhi quote marks hain.

## Agla sawaal

Number ko text kaun banata hai? Koi nahi. Form ki field **hamesha** text deti hai, insaan kuch bhi likhe. Page use waisa hi bhej deta hai.

Aur pehle se wahan kya tha? `data/functions.json` batati hai:

```json
{ "id": 1, … "plates": "10" },
{ "id": 5, … "plates": 250 }
```

Yaani file me dono kism hain, aur `routes/functions.js` ki ek line un sabse milti hai:

```js
found.plates += plates;
```

Do numbers ho to `+` jodta hai. Ek taraf text ho to wo chipka deta hai: `"10" + "5"` hai `"105"`.

Board ke ajeeb order ki jad bhi yahi hai. `lib/board.js` poochta hai `a.plates > b.plates`. Do text ek-ek akshar karke milaaye jaate hain, jaise dictionary me: `"100"` pehle aata hai `"20"` se, kyunki `1` pehle hai `2` se, aur `"9"` unme sabse aakhir me. Koi error nahi, koi `500` nahi: bas plates galat.

## Theek kaise kiya

Har darwaaze par sirf numbers andar aane do. Darwaaze teen hain. File, `readAll` me:

```js
return list.map((one) => ({ ...one, plates: Number(one.plates) }));
```

Aur wo do routes jo count lete hain, `isCount` ke haan kehne ke baad:

```js
found.plates += Number(plates);
```

Naye function ko isi tarah `plates: Number(plates)` milta hai. Ab `+` jodta hai, `>` numbers milaata hai, do barabar count sach me barabar hain, aur har jawab me number hai. `lib/board.js` me kuch badalna nahi padta.

## Jo repair sirf sahi lagte hain

- **`Number(plates)` sirf ek taraf.** Purana 10 ab bhi text hai: `"10" + 5` phir `"105"` hai.
- **Jawab me `parseInt`.** Jawab saaf dikhta hai, `105` bina quote marks ke, aur utna hi galat hai jitna pehle tha. Galti save karte waqt hui thi.
- **Text ko `400` se mana karna.** Phones chalte hain, aur teen kitchens ka page band ho jaata hai.
- **Sirf `a.plates - b.plates` se sort karna, aur kuch nahi.** Minus khud numbers bana leta hai, isliye order sahi lagta hai. Par 20 plates wale do functions ab waise khade hain jaise save hue the, naam se nahi.

## Agli baar jaldi kaise dikhe

- JSON ko quote marks ke saath padho. `"5"` aur `5` page par ek jaise dikhte hain, network panel me nahi.
- Form, address ya purani file se jo aata hai wo text hai, jab tak tum use badlo nahi. Use ek hi jagah check karo **aur** badlo. Yahan `isCount` ne kaha "ye count hai", aur sabne maan liya ki wo number hai.
- 9, 10 aur 100 se test karo. 10, 20 aur 30 ho to dictionary bhi sahi order de deti hai.
- Purani rows purani hi rehti hain. Andar aane ka raasta theek karo to poocho ki file me pehle se kya pada hai.

[[code-tabs]]
