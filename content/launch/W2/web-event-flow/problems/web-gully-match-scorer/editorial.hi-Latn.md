## Idea

Pad aur scoreboard ko ek doosre ko jaanne ki zaroorat nahi. Pad apne khud ke event se batata hai ki kya hua, aur jise matlab hai wo upar sunta hai. Phir kaam itna hai ki sahi waqt par sahi listeners hon: ek hamesha ke liye, ek sirf ek call ke liye, ek jo aata-jaata hai.

## Kadam-kadam

**1. Apna event bhejo.** Baatein `detail` me jaati hain. Apna event wahin rehta hai jahan se bheja, jab tak aap `bubbles` na maango:

```js
pad.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
```

`runs` number hona chahiye. Text `"4"` score se chipak jaata: `04/0`.

**2. Ek call wala listener.** `{ once: true }` pehle event ke baad listener ko hata deta hai:

```js
match.addEventListener("twenty-up", playDhol, { once: true });
```

Ye shuru me karo aur har nayi innings par. Pichhli innings 20 tak nahi pahunchi to listener abhi bhi wahin hai. Wahi function dobara jodne se kuch nahi badalta, isliye dhol do baar nahi bajta.

**3. Jaane wala listener.** `removeEventListener` ko wahi event ka naam aur bilkul wahi function chahiye. `sayBall` ka naam hai, isliye dono lines usi ko bata sakti hain.

**4. Focus kahan hai?** Jo button `disabled` ho jaaye wo focus nahi rakh sakta. Isliye pehle doosri taraf ko enable karo, phir `focus()` bulao.

**5. Ek Tab stop.** Jis button par focus aata hai uska `tabIndex` 0 hai, baaki sabka -1. Arrows sirf focus badalte hain; baaki `focusin` karta hai.

## Aam galtiyan

- **`bubbles: true` nahi.** Event pad par hi khatam ho jaata hai, aur board `0/0` par rehta hai.
- **Dono jagah `(event) => sayBall(event)`.** Ye do alag functions hain, isliye kuch hatta hi nahi. On, off, on ke baad har ball do lines deti hai.
- **`once` sirf shuru me.** Dhol pehli innings me bajta hai aur phir kabhi nahi.
- **Sirf `disabled`, `focus()` nahi.** Ball 8 ke baad keyboard wale ko `New innings` dhoondhna padta hai.

## Poora solution

[[code-tabs]]
