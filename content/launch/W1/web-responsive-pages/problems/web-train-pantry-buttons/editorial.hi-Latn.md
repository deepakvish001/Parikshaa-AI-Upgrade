## Idea

Ungli button ke **box** par padti hai, uske andar ki drawing par nahi. Isliye drawing chhoti aur shaant reh sakti hai, bas uske aas-paas ka box bada hota hai. Angootha screen ka lagbhag ek centimetre dhak leta hai; uske liye 44 px achha size hai.

## Kadam-kadam

**1. Box ko sabse chhota size do.** `min-width` aur `min-height` ek vaada hain: isse kam kabhi nahi, content ko chahiye to zyada.

```css
.icon-btn,
.pages a {
  min-width: 44px;
  min-height: 44px;
}
```

**2. Links ko bhi sunao.** Buttons bade ho gaye, links nahi. Link ek inline element hai, aur inline elements width aur height ko nahi maante, minimum wali ko bhi nahi. Grid bante hi wo asli box ban jaata hai, aur yahi do lines icon ko beech me laati hain:

```css
.icon-btn,
.pages a {
  display: grid;
  place-items: center;
}
```

**3. Unhe door rakho.** Angootha chooke to khaali jagah par pade, "remove" par nahi:

```css
.controls,
.pages ul {
  gap: 8px;
}
```

**4. Sabse chhote phone ka hisaab lagao.** Paanch links aur chaar gaps: 5 × 44 + 4 × 8 = 252 px. 320 px ki width par 288 px milte hain, isliye row aa jaati hai.

Box ko andar se bhi bada kar sakte ho. Buttons ke liye `padding: 13px`, 1 px ka border aur 16 px ka icon milkar 13 + 13 + 2 + 16 = 44 px bante hain.

## Aam galtiyan

- **Icon bada karna.** Box to badhta hai, par page chillane lagta hai, aur har icon khaane ke naam se bhaari dikhta hai.
- **Link par sirf `min-height`.** Jab tak link inline hai, kuch nahi hota.
- **Box bada, icon kone me.** User drawing par nishana lagata hai, jo ab target ke kinare par hai.
- **Sabke liye 56 px.** Bade phone par achha hai. 320 px par paanch links ko 312 px chahiye, aur page sideways scroll karta hai.

## Kitna bada kaafi hai?

WCAG 2.2 level AA par 24 by 24 px maangta hai, kuch chhoot ke saath, jaise jab chhote target ke aas-paas kaafi jagah ho. Uska sakht level AAA 44 by 44 px maangta hai. Apple bhi 44 points ki salah deta hai aur Google 48 dp ki. 24 px ko sabse neeche ki had maano aur 44 px ko lakshya.

Agar office ki koi bhari table mouse ke saath chhoti hi rehni chahiye, to bada size sirf ungliyon ke liye aa sakta hai:

```css
@media (pointer: coarse) {
  .icon-btn { min-height: 44px; }
}
```

`coarse` ka matlab hai ki main pointer bareek nahi hai, jaise phone par. Is jaise page par bade targets mouse ki bhi madad karte hain, isliye query ki zaroorat nahi.

## Poora solution

[[code-tabs]]
