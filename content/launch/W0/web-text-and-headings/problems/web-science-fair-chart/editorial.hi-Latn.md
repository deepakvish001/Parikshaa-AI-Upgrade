## Idea

Kuch text apne akshar se zyada kehta hai. 10³ ka 3 kisi lambe number ka digit nahi hai. `RWH` me do shabd chhupe hain. `2:15 pm` ek pal hai jo calendar me rakha ja sakta hai. Chaaron tag page me wahi chhoota hua hissa likhte hain.

## Kadam-kadam

**1. Neeche aur upar.** Formula me neeche wala 2 atoms ginta hai: H₂O me hydrogen ke do. m² ka upar wala 2 matlab metre guna metre. Aur 10³ hai 10 × 10 × 10, yaani 1,000. Chart ka hisaab sahi hai: 100 m² chhat par 10 mm baarish matlab 1 m³ paani, aur wo 1,000 litres hota hai.

**2. Short form.** Poora naam `title` me rehta hai, aur mouse shabd par rukne se dikhta hai. Phone par wo kisi ko nahi dikhta. Agar har padhne wale ko pata hona zaroori hai to ek baar poora likho: "rainwater harvesting (RWH)".

**3. Programs ke liye time.** Log text padhte hain, programs `datetime` padhte hain:

```html
<time datetime="14:15">2:15 pm</time>
```

`06-11-2026` June bhi ho sakta hai aur November bhi. Jis roop me saal pehle hai uska har jagah ek hi matlab hai. Dopahar ke baad ke ghante me 12 jodo.

## Aam galtiyan

- **Poora tukda andar.** `<sub>H2O</sub>` me sab kuch neeche chala jaata hai. Sirf number andar jaata hai.
- **Text chhota karne ke liye `<sup>`.** Ye tag us text ke liye hai jiski jagah ka matlab ho. Dikhawe ke liye CSS hai.
- **Din ka ek digit.** `2026-11-6` valid nahi, `2026-11-06` hai.
- **Bane-banaye nishaan.** Unicode me `²` hai, par har akshar ka chhota nishaan nahi. Tag kisi bhi text par chalte hain.

## Poora solution

[[code-tabs]]
