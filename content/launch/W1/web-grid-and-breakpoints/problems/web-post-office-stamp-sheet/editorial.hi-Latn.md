## Idea

Grid me sirf ek column aur ek row bhi ho sakti hai. Tab wo ek aisa box hai jise pata hai ki andar ki cheez kahan rakhni hai. Yahan har `.cell` aisa hi ek chhota grid hai, aur uska stamp akela item hai.

Kaam do properties karti hain. `place-items` **parent** par lagti hai aur uske saare items ke liye bolti hai. `place-self` **ek item** par lagti hai aur sirf usi ke liye jawab deti hai.

## Kadam-kadam

**1. Har stamp ko beech me rakho.**

```css
.cell {
  display: grid;
  place-items: center;
}
```

`place-items` do properties ka chhota roop hai: `align-items` (upar-neeche) aur `justify-items` (left-right). Ek shabd dono set kar deta hai. Stamps ki width aur height di hui hai, isliye unhe kuch nahi kheenchta, aur stamp ya cell kitna bada hai isse farak nahi padta.

**2. Bike hue ko alag jagah khada hone do.**

```css
.sold {
  place-self: end;
}
```

Left se right padhe jaane wale page par dono dishaon ka `end` matlab neeche right kona. Baaki saare stamps ab bhi cell ki baat maante hain.

## `place-content` ya `justify-content` kyun nahi?

Flex se tum `justify-content: center` jaante ho, isliye yahan bhi haath usi par ja sakta hai. Grid me naam kaam baant lete hain:

- `…-items` aur `…-self` item ko **uske apne grid area ke andar** khiskate hain.
- `…-content` container ke andar **khud columns aur rows ko** khiskata hai.

`place-content: center` se stamps beech me aa to jaate hain, isliye pehli nazar me sahi lagta hai. Par dekho hua kya. Aam taur par akela column cell ki width tak phailta hai, aur akeli row uski height tak. `place-content: center` ke saath wo sikud kar stamp jitne ho jaate hain, aur ye chhota area beech me chala jaata hai. Ab `place-self: end` bike hue stamp ko aise area ke end me rakhta hai jo theek stamp jitna hi hai. Kuch nahi hilta.

Browser ka grid inspector ye lines dikhata hai. Item ke paas kahan jagah hai, ye dekhne ka sabse tez tarika wahi hai.

## Aam galtiyan

- **Cell par `place-content`.** Saare stamps beech me hain, bika hua bhi.
- **Sirf `justify-items: center`.** Ye left-right kaam karta hai. Stamps ab bhi upar chipke hain.
- **Sirf `justify-self: end`.** Bika hua stamp right me jaata hai, par oonchai me beech me hi rehta hai.
- **Pixels se khiskana.** `left: 64px; top: 36px` ek screen par ek cell ke ek stamp ke liye theek hai. Badi sheet aur phone par sizes alag hain.

## Poora solution

[[code-tabs]]
