## Idea

Palatne wala card ek hi haalat hai, "kya back upar hai?", jo teen tarah se dikhti hai: aankh ko palatne se, keyboard ko chhupane se, aur screen reader ko `aria-pressed` se. Ek hi function teeno set kare to unme kabhi jhagda nahi hota.

## Kadam-kadam

**1. Do sides, ek jagah.** Grid me dono sides ek hi cell le sakti hain. Cell lambi wali jitna ooncha hota hai, aur doosri utni khinch jaati hai. `position: absolute` se back gina hi nahi jaata, aur lamba meaning bahar nikal aata.

```css
.card { display: grid; }
.side { grid-area: 1 / 1; }
```

**2. Palatna.** Back shuru se `180deg` ghooma hua hai, taaki card ke ghoomne ke baad wo seedha padha jaaye. `transform-style: preserve-3d` dono sides ko ek hi space me rakhta hai, `backface-visibility: hidden` peeche se dikhne wali side chhupata hai, aur parent par `perspective` gehraai deta hai.

**3. Nazar se door matlab gayab nahi.** Tab phir bhi doosri taraf ke button par jaata. `visibility: hidden` use hata deta hai. Wo `0.3s` der se badalta hai, jab card apne kinare par khada hota hai, isliye kisi ko dikhta nahi:

```css
.side { transition: visibility 0s .3s; }
```

**4. Ek function.** `show(turned)` class aur `aria-pressed` set karta hai. Palatna, "Next verse" aur Escape sab use hi bulate hain.

**5. Focus.** Escape back ko chhupata hai to uske andar ka focused button focus ke saath gayab ho jaata. Isliye focus "Turn the card" par jaata hai, par sirf tab jab wapas palatne ko kuch tha.

**6. Kam motion.** Transitions ke bina dono sides turant badalti hain. Baaki sab wahi rehta hai.

## Aam galtiyan

- **Sirf `backface-visibility`.** Sab sundar dikhta hai, jab tak koi Tab na dabaye.
- **Back ko khud na ghumana.** Phir meaning ulte (mirror) aksharon me dikhta hai.
- **Escape jo hamesha focus hilaye.** Front par wo padhne wale ko uski jagah se kheench leta hai.

## Poora solution

[[code-tabs]]
