## Idea

`transform` box ko page ka layout ban jaane ke baad khisakata hai. Browser taiyaar tasveer uthata hai aur `8px` upar paint karta hai; aas-paas ki cheezon ke liye box ab bhi purani jagah par hai. `margin`, `top` ya `height` layout ko hi badalte hain, isliye browser ko har frame me sab kuch phir se rakhna padta hai, aur margin padosiyon ko dhakelta bhi hai.

## Kadam-kadam

**1. Do tasveerein.** Pehle dono haalat, bina softness ke:

```css
.see { opacity: 0; }

.stall:hover,
.stall:focus-within { transform: translateY(-8px); }

.stall:hover .see,
.stall:focus-within .see { opacity: 1; }
```

`opacity: 0` wala link ab bhi maujood hai: uski jagah hai, aur Tab us tak pahunchta hai. Usi pal `:focus-within` use dikha deta hai.

**2. Phir beech ka raasta.** Property ka naam likho, `all` kabhi nahi:

```css
.stall { transition: transform .3s; }
.see { transition: opacity .3s; }
```

**3. Transition kahan likhein.** Browser use us haalat se leta hai jis **taraf** box ja raha hai. Wapsi me wo rest wala stall hai. Isliye transition seedhe rule me hona chahiye, jo dono haalat me sach hai.

## Aam galtiyan

- **Sirf `:hover`.** Keyboard ka focus aise link par pahunchta hai jo kisi ko dikhta nahi.
- **Transition hover wale rule ke andar.** Upar aaram se, neeche jhatke se.
- **Link ke liye `visibility: hidden` ya `display: none`.** Tab use chhod kar nikal jaata hai, isliye `:focus-within` kabhi sach nahi hota.
- **`transition: all`.** Wo us cheez ko bhi animate karta hai jo koi agle saal badlega, width ya padding, aur mehnga padta hai.

Ek baat baad ke liye: bilkul neeche ke kinare par stall mouse ke neeche se upar nikal jaata hai aur kaanp sakta hai. `:hover` ko hilte box ke bahar ek sthir box par rakhne se ye theek ho jaata hai.

## Poora solution

[[code-tabs]]
