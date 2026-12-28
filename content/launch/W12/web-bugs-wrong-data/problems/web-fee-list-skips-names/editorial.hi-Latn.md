## Humne kya dekha

Ek mail me do reports hain, isliye ek-ek karke lete hain. Dono me status `200` hai aur log chup hai. Page wahi dikhata hai jo use bheja jaata hai, to use chhodkar seedha server se poochhte hain.

## Agla sawaal

Khoye naamon ke liye teeno pages maangte hain aur unke sire likh lete hain:

| `page` | pehla | aakhri | rows |
|---|---|---|---|
| 1 | Aarav Menon | Imran Qureshi | 10 |
| 2 | Jatin Mehra | Ravi Shankar | 10 |
| 3 | Tanvi Kulkarni | Zoya Mirza | 2 |

**Har** border par ek naam gayab hai: Ishita Bose, 11th, aur Sana Sheikh, 22nd. Jo nuksaan barabar doori par baar-baar aaye, wo ginti ki galti hai. Page 2 12th naam se shuru hota hai, yaani 11 chhode gaye, jabki dikhaye sirf 10 the.

Search ke liye wo print karte hain jo dono lagne par database ko jaata hai, `JSON.stringify` se:

```
{"$or":[{"tuition":{"$gt":0}},{"books":{"$gt":0}}]}
```

Isme "ra" kahin hai hi nahi. Search galat nahi hui, wo server se nikli hi nahi.

## Theek kaise kiya

List jitna dikhati hai usse ek row zyada maangti hai, taaki pata chale ki aage page hai ya nahi. Ye achhi tarkeeb hai, aur `limit` ko wo 11 chahiye. Par `skip` un rows ko ginta hai jo **dikhayi** gayi:

```js
.skip((page - 1) * PAGE_SIZE)
.limit(asked)
```

Dono filters objects hain, aur dono ki key ek hi hai, `$or`. Jab `...` unhe ek object me daalta hai, baad wala `$or` pehle wale ki jagah le leta hai. JavaScript kuch nahi kehta. List me dono saath-saath reh sakte hain:

```js
const wanted = [];
if (q) wanted.push(startingWith(q));
if (due) wanted.push(owing);
const filter = wanted.length ? { $and: wanted } : {};
```

Aakhri line isliye chahiye kyunki MongoDB khaali `$and` nahi leta.

## Jo repair sirf sahi lagte hain

- **Das rows maangna aur poore page ko "aage aur hai" samajhna.** Saare 24 naam aa jaate hain. Par theek 20 students hon to page 2 bhi poora hai, aur Next ek khaali page par le jaata hai.
- **Dono filters ko ulta rakhna.** Ab search jeetti hai aur tick bhool jaata hai. Accounts ki mail doosre aadhe ke saath laut aati hai.
- **Chaaron conditions ek hi `$or` me.** Ab koi kisi ki jagah nahi leta, par koi bhi ek kaafi hai, aur Zoya Mirza phir aa gayi.
- **Page padhne ke baad JavaScript me dues chhaantna.** Pehle das naamon me sirf do ka kuch baaki hai, to page 1 par do rows dikhti hain aur baaki log aage ke pages par pade rehte hain. Pehle filter, phir page kaato.

## Agli baar jaldi kaise dikhe

Pages wali kisi bhi list ka ek sachcha test hai: saare pages jodo aur poori list se milao, koi naam kam nahi aur koi do baar nahi. Ise 0, 10, 11 aur 20 rows ke saath karo, kyunki galti borders par hoti hai. Filters ke liye jodi me test karo, sirf akele nahi. Aur jo objects ek hi jagah nahi likhe gaye, un par `...` sambhalkar lagao: unki koi key ek jaisi hui, to ek gayab ho sakta hai.

[[code-tabs]]
