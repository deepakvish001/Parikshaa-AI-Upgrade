## Idea

Seat ke paas pehle se do khaali box hain, `::before` aur `::after`. Ek arrow banta hai, doosra text. Dono hamesha maujood hain, bas dikhaye jaate hain, isliye page par kuch nahi hilta.

## Kadam-kadam

**1. Seat hi scale hai.** `.seat { position: relative; }` se dono box usi se naape jaate hain. Tab `100%` seat ki oonchai hai, aur gap padhna aasaan hai:

```css
.seat::after {
  content: attr(data-tip);
  bottom: calc(100% + 10px);
  width: 160px;
}
```

`attr()` har seat ka apna text laata hai. Ek hi rule saari 16 seats ka kaam karta hai.

**2. Beech me rakho, phir kinare theek karo.** `left: 50%` left kinare ko beech me rakhta hai; `translateX(-50%)` box ko uski apni aadhi width peeche kheenchta hai. Phone par bahar wale box screen se nikal jaate, isliye wo apni seat ki seedh me aate hain:

```css
.row li:last-child .seat::after { right: 0; left: auto; transform: none; }
```

`transform: none` zaroori hai: warna purana shift bacha rehta hai. Arrow alag box hai, isliye wo seat ke upar hi rehta hai.

**3. Arrow** 16 by 8 ka rectangle hai, `clip-path: polygon(0 0, 100% 0, 50% 100%)` ke saath: upar ke do kone aur neeche ke kinare ka beech.

**4. Sabko dikhao.** `:hover` mouse ke liye hai, `:focus-visible` keyboard ke liye. `prefers-reduced-motion: reduce` me transition hat jaata hai, par tooltip phir bhi dikhta hai.

**5. `pointer-events: none`.** `opacity: 0` wala box mouse ke liye phir bhi wahin hai. Is line ke bina, na dikhne wale box upar ki row ko dhak lete hain.

Yahi shabd har button ke `aria-label` me bhi hain: jaankari sirf tooltip me nahi honi chahiye.

## Aam galtiyan

- **Sirf `:hover`.** Keyboard wale user ko kuch pata nahi chalta.
- **Aakhri seat ke liye `li:nth-child(6)`.** Side berths ki row me chaar hi hain.
- **Coach par `overflow: hidden`**, scroll rokne ke liye. Wo text ko kaat deta hai.

## Poora solution

[[code-tabs]]
