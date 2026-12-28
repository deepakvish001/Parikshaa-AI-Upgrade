## Idea

Har likhi hui line ke aksharon ke neeche ek na dikhne wali line hoti hai: **baseline**. Jab bada aur chhota shabd usi ek line par hote hain, aankh unhe ek hi line ki tarah padhti hai. Agar unke boxes ka kinara milaya, to wo tedhe lagte hain, kyunki box me aksharon ke neeche khaali jagah bhi hoti hai, aur bade type me wo zyada hoti hai.

## Kadam-kadam

**1. Row banao.** Hisse saath-saath aate hain, left se shuru hote hain, aur jagah sirf unke beech banti hai:

```css
.rate {
  display: flex;
  gap: 8px;
}
```

Ab dekho: teenon upar se latke hain, jaise rassi par kapde.

**2. Likhaai milao, boxes nahi.**

```css
.rate { align-items: baseline; }
```

Browser har item ki pehli baseline dhoondhta hai aur items ko upar-neeche khiskata hai jab tak ye lines mil na jaayein. Wo asli font padhta hai, isliye rule 28, 40 aur 64 px sab par sahi hai, bina tumhare kisi number ke. `.change` box ki padding bhi ise nahi bigadti: box bas line se thoda neeche tak jaata hai.

## Aam galtiyan

- **`align-items: flex-end`.** Ye boxes ke neeche wale kinare milata hai. 64 px ke amount me ankon ke neeche 15 px ki unit se zyada khaali jagah hai, isliye unit doob jaati hai.
- **`align-items: center`.** Text ke saath icon ho to achha hai. Yahan chhote shabd aadhi oonchai par tairte hain.
- **Margin se theek karna.** `margin-bottom: 2px` onion card par bilkul sahi lag sakta hai. Tomato card par wo galat hai, aur doosre font me har jagah galat.
- **`justify-content: space-between`.** Unit apne number se door chali jaati hai, aur dono saath nahi padhe jaate.

## Poora solution

[[code-tabs]]
