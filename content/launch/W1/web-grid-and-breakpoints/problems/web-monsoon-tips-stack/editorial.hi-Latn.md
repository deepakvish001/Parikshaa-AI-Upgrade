## Idea

Page tab koodta hai jab upar ki cheez ki oonchai badalti hai. Isliye tips ko badlo mat: **chaaron ko layout me rakho, ek hi grid cell par**. Cell ko sabko jagah deni hai, isliye wo sabse lambi tip jitna ooncha ho jaata hai. Phir bas ye tay karo ki dikhegi kaun si.

## Kadam-kadam

**1. Sabke liye ek cell.** Aam taur par grid har item ko apna alag cell deta hai. Agar cell ka naam tum khud likho, to kai items ek hi cell me reh sakte hain:

```css
.tips { display: grid; }

.tip,
.stamp { grid-area: 1 / 1; }
```

Row apne sabse oonche item jitni oonchi hoti hai, aur har width par ye naap phir se hota hai. Tips apne aap stretch hoti hain, isliye chhoti tips bhi cell ko bhar deti hain.

**2. Stamp.** Wo bhi usi cell me hai, par use stretch nahi hona. `place-self` ek item ko uske cell ke andar khiskata hai: pehle upar-neeche, phir left-right.

```css
.stamp { place-self: start end; }
```

HTML me wo sabse aakhir me hai, isliye tips ke upar paint hota hai.

**3. Chhupao, par jagah rakho.** `visibility: hidden` theek wahi karta hai jo chahiye. Tip apni jagah leti rehti hai, par dikhti nahi, click nahi leti, Tab wahan nahi jaata aur screen reader use nahi padhta:

```css
.tip { visibility: hidden; }

#pick-seeds:checked ~ .tips #tip-seeds,
#pick-drains:checked ~ .tips #tip-drains,
#pick-lightning:checked ~ .tips #tip-lightning,
#pick-cattle:checked ~ .tips #tip-cattle { visibility: visible; }
```

`~` baad me aane wale sibling ko dhoondhta hai, aur `.tips` radios ke baad aata hai. `.panel:has(#pick-seeds:checked) #tip-seeds` bhi chalta hai.

**4. States label par dikhao.** Radio khud kaat kar chhupa diya gaya hai, isliye user ko jo bhi dikhna chahiye wo paas wale label par hoga:

```css
.pick:checked + .choice { color: #10272e; background: #f4c95d; }

.pick:focus-visible + .choice { outline: 3px solid #fff; outline-offset: 3px; }
```

Chaaron radios ka `name` ek hi hai. Isiliye Tab poore group par ek hi baar rukta hai, aur andar arrow keys chalti hain.

## Chhupane ke teen tareeke

| | Jagah rakhta hai | Tab uske link tak jaata hai |
|---|---|---|
| `display: none` | nahi | nahi |
| `opacity: 0` | haan | haan |
| `visibility: hidden` | haan | nahi |

## Aam galtiyan

- **`display: none`.** Hataayi hui tip ki oonchai hoti hi nahi, isliye chhoti tip par `.tips` sikud jaata hai aur helpline koodti hai.
- **Sirf `opacity: 0`.** Dekhne me kaam poora lagta hai. Par Tab un links par jaata hai jo dikhte nahi, aur aakhri tip baaki tips ke upar padi hoti hai aur unke clicks le leti hai.
- **`position: absolute` aur fixed height.** Aisi tips apne parent ko koi oonchai nahi deti, isliye number ka andaaza lagana padta hai. `340px` laptop par baithta hai. Phone par text ko zyada lines chahiye, aur wo helpline ke upar chala jaata hai.
- **Radio par outline.** Radio kaat diya gaya hai, aur uske saath uska outline bhi. Keyboard wale user ko kuch nahi dikhta.

## Poora solution

[[code-tabs]]
