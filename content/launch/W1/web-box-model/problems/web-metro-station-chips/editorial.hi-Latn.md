## Idea

Sizes shuru se sahi the. Galat tha **box ka type**. Link inline hota hai, vaakya ke andar behne ke liye bana hai, aur inline box apni width aur height ke baare me kisi ki nahi sunta. Har hisse ke liye do sawaal poochho: kya ise doosron ke saath line me khada hona hai, aur kya iska size gina jaana chahiye?

## Kadam-kadam

**1. Station: line me, aur size gina jaaye.** Yahi `inline-block` hai:

```css
.chip {
  display: inline-block;
  padding: 10px 16px;
}
```

Text ki line 24 pixel oonchi hai. Upar 10 aur neeche 10 milkar 44 bante hain, lagbhag utna jitna anguthe se aaram se dab jaaye. Ab line itni badhti hai ki poora box usme aa jaaye, isliye stations ki do lines ek doosre par nahi chadhti.

**2. Gate: apni alag row.** `block` apne parent jitna chauda hota hai. Link poori row bhar deta hai, aur right ki khaali jagah dabaane par bhi chalta hai.

**3. Platform number: pakke size wala shabd.** `inline-block` se wo vaakya me hi rehta hai, aur `width` aur `height` maane jaate hain. Ek digit ho ya do, box wahi rehta hai.

**4. Help ke links: unhe rehne do.** Vaakya ke andar ka link line khatam hone par baaki shabdon ki tarah tootna chahiye. `inline` isi kaam me achha hai.

## Aam galtiyan

- **Inline link par aur padding.** Rang badhta hai, jagah nahi. Wo upar aur neeche ki lines par chadh jaata hai.
- **Sab kuch `block`.** Har station ko apni row milti hai, aur platform number apne vaakya ko teen tukdon me tod deta hai.
- **Har `a` ke liye ek rule.** Wo un links ko bhi badal deta hai jinke baare me tumne socha nahi tha. Text ke andar `inline-block` link aage beh nahi sakta: jagah kam ho to poora box agli line me chala jaata hai.
- **Padding se size banana.** Padding text me judti hai, isliye 12 ka box 2 ke box se chauda banta hai.

## Poora solution

[[code-tabs]]
