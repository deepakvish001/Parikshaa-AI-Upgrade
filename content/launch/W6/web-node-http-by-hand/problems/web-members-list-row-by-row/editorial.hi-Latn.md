## Idea

Jawab shuru hone se pehle poora taiyaar hona zaroori nahi. Head ke baad body jitne chahe tukdon me ja sakti hai, aur sirf end use band karta hai. Isliye server ko poora register kabhi haath me nahi rakhna padta, sirf wo thodi rows jo raaste me hain. Ye tabhi sach hai jab **padhna bhejne ka intezaar kare**.

## Ek-ek kadam

**1. Tukde.** JSON list yaani ek `[`, rows jinke beech comma hai, aur ek `]`. Generator bilkul yahi keh sakta hai:

```js
yield "[";
let before = "";
for await (const row of rows) {
  yield before + JSON.stringify(row);
  before = ",\n";
}
yield "]\n";
```

Comma har row se **pehle** aata hai, bas pehli row ko chhod kar. Padhte waqt ye kabhi pata nahi hota ki row aakhri hai ya nahi, par ye hamesha pata hota hai ki wo pehli hai ya nahi. Ek bhi row na ho, tab bhi `[` aur `]` milkar sahi list hain.

**2. Intezaar.** `pipeline(Readable.from(asJson(readRows())), res)` generator se agla tukda tabhi maangta hai jab `res` me jagah ho. Jis generator se koi nahi maangta wo apne `yield` par ruka rehta hai, isliye register bhi ruka rehta hai. Hamare run me 3000 me se kisi bhi pal 10 se kam rows intezaar me thi.

**3. Lambai.** Hum `content-length` nahi bhejte, kyunki wo abhi kisi ko pata nahi. Tab Node `transfer-encoding: chunked` use karta hai: har tukda apni lambai aage likh kar jaata hai, aur poochne wale ka program unhe jod leta hai.

**Yahi haath se:** jab kaafi kuch intezaar me ho, `res.write` `false` deta hai. Tab agli row se pehle `await once(res, "drain")`. Ye bhi sahi hai, par poochne wala beech me chala jaaye to `drain` kabhi nahi aata aur function hamesha ruka rehta hai. `pipeline` ye dekh leta hai aur register ko rok deta hai.

## Aam galtiyan

- **Loop me `res.write`, aur uska jawab na dekhna.** Lagta hai ki tukdon me ja raha hai. Par jo rows line nahi le paati wo memory me rehti hain, saari ki saari.
- **`before` function ke bahar.** Pehle poochne wale ko sahi list milti hai, aur doosre ki list comma se shuru hoti hai.
- **Chhoti list ko ek hi baar `JSON.stringify` karna** galti nahi hai. Ye tareeka un jawabon ke liye hai jo bina limit badh sakte hain.

## Poora solution

[[code-tabs]]
