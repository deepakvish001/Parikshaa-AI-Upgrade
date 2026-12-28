## Idea

"Kam motion" ka matlab "kam page" nahi hai. Visitor ko wahi sab milna chahiye jo baaki sabko milta hai, bas cheezein udti na phirein. Isliye har animation ke liye do sawaal hain: ise rokoon kaise, aur **rukne ke baad bachta kya hai?**

## Kadam-kadam

**1. Ichchha poochho.** Media query screen ke saath-saath visitor ke baare me bhi pooch sakti hai:

```css
@media (prefers-reduced-motion: reduce) {
  .kite, .kite::after, .book, .notice { animation: none; }
}
```

`calm.css` `base.css` ke baad aata hai, isliye barabar wazan par tumhare rules jeette hain.

**2. Dekho kya bacha.** Patang, poonchh aur button apne rest wale roop me laut aate hain, aur wo theek hai. Notice rest me `opacity: 0` hai aur left me bahar khada hai. Use dikhane wali cheez sirf uski animation thi. Isliye tum use animation ki aakhri tasveer dete ho:

```css
.notice { opacity: 1; transform: none; }
```

**3. Bina animation ki harkat.** Button `:hover` rule me `translate` se uchhalta hai. `translate` wapas lo aur rang rehne do: rang ya opacity ke badalne se kisi ko chakkar nahi aata.

## Aam galtiyan

- **`* { animation: none }` aur bas.** Hawa wala notice gayab, theek unhi visitors ke liye jinki tum madad karna chahte the. Aur `*` `::before` aur `::after` tak nahi pahunchta: poonchh hilti rehti hai.
- **`animation-play-state: paused`.** Patang jahan hai wahin ruk jaati hai, aur notice shayad aadhe raste me.
- **Media query bhoolna.** Phir page sabke liye ruk jaata hai.

Apne pages par aazmane ke liye phone ya laptop ki setting badlo, ya browser ke developer tools ka "Rendering" panel kholo.

## Poora solution

[[code-tabs]]
