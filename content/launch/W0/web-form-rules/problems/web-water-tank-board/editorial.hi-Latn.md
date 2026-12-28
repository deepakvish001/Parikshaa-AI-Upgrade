## Idea

Is page ki teen cheezein ek jaisi dikhti hain, kyunki har ek number dikhati hai. Par unka matlab alag hai. Tank ka level upar-neeche hota rehta hai: wo `<meter>` hai. Safai shuru se ant tak badhti hai: wo `<progress>` hai. Cost doosre fields se nikalti hai: wo `<output>` hai. Matlab dekhkar chuno to screen reader sahi baat bolta hai aur rang browser khud chunta hai.

## Kadam-kadam

**1. Tank ka level.**

```html
<meter id="tank-a" min="0" max="40" low="10" high="25" optimum="40" value="32">32 of 40 thousand litres</meter>
```

`low` aur `high` scale ko teen hisson me baantte hain. `optimum` batata hai ki sabse achhi value kis hisse me hai. Yahan wo upar wale hisse me hai, isliye 32 achha hai, 18 warning hota, aur 7 alarm hai. Ghar ki bijli ke liye chhota `optimum` ye order ulta kar deta.

**2. Kaam jiska hissa pata hai.** `<progress>` me sirf `value` aur `max` hote hain. Wo hamesha 0 se shuru hota hai:

```html
<progress id="cleaning" max="5" value="3">3 of 5 steps done</progress>
```

**3. Kaam jiska hissa pata nahi.** `value` mat likho. Tab browser aisa bar dikhata hai jo kehta hai "kaam chal raha hai", aur koi matra nahi batata.

**4. Result.** `for` me un fields ki ids aati hain jinse wo banta hai, beech me space ke saath:

```html
<output id="cost" for="tankers rate"></output>
```

Script iska text badalti hai. Screen reader naya total khud bol sakta hai, kyunki `<output>` ek live region hai.

**5. Naam.** `<label for="…">` teenon elements ke liye kaam karta hai, bilkul `<input>` ki tarah. Isiliye `id` zaroori hai.

## Aam galtiyan

- **Tank ke liye `<progress>`.** Tank koi kaam nahi jo poora hoga. Is element me `low` aur `high` bhi nahi hote, isliye 7 bhi 32 jitna theek dikhta hai.
- **Anjaan kaam ke liye `value="0"`.** Zero ka matlab hai "shuru nahi hua". Pata nahi ka matlab hai koi `value` nahi.
- **`optimum` nahi likha.** Tab browser scale ke beech ko sabse achha maanta hai. Wo 20 hai, isliye 32 wale tank ko warning ka rang milta hai.
- **`max` chhoot gaya.** Uska default 1 hai, isliye 32 ki `value` 1 ban jaati hai aur bar poora bhara dikhta hai.

## Poora solution

[[code-tabs]]
