## Idea

Yahan do alag cheezein chahiye. JavaScript har tank ke liye **ek value** nikaalkar CSS ko deti hai, aur drawing CSS karta hai. Aur kaam sahi waqt par shuru ho, jab tanks page par aa chuki hon.

## Kadam-kadam

**1. Litres se percent.** `dataset` text deta hai, isliye pehle numbers banao:

```js
const share = (Number(tank.dataset.litres) / Number(tank.dataset.holds)) * 100;
const percent = Math.min(Math.round(share), 100);
```

`Math.min` do me se chhota number deta hai. Market tank ka naap 105 percent hai, to 100 jeetta hai.

**2. Value style sheet ko do.** Har element ka ek `style` hota hai. Jo naam `--` se shuru hota hai, use `setProperty` se set karte hain:

```js
tank.style.setProperty("--level", `${percent}%`);
```

`style.css` me `height: var(--level)` likha hai, matlab "utna ooncha jitna variable kahe". Har tank ka apna `--level` hai, isliye har ek ka apna paani hai.

**3. Page ka intezaar karo.** Browser file ko upar se neeche padhta hai. `<head>` me script milte hi wo rukta hai aur use chalata hai, aur `document.querySelectorAll(".tank")` ko kuch nahi milta. Aakhri line padh lene ke baad browser `DOMContentLoaded` event bhejta hai. Use batao ki tab kaunsa function chalana hai:

```js
document.addEventListener("DOMContentLoaded", fillTanks);
```

`fillTanks` ke baad brackets nahi hain: tum function de rahe ho, browser use baad me bulayega. Tumhare apne pages me `<script defer src="…">` bhi isi tarah rukta hai.

## Aam galtiyan

- **`fillTanks()` ko turant bulana.** List khaali hai, loop zero baar chalta hai aur koi error nahi aata. Isi chuppi ki wajah se bug dikhna mushkil hai.
- **`%` ke bina `percent`.** CSS me height `62` ka koi matlab nahi. Text sahi hai aur tank khaali rehti hai.
- **Upar ki seema nahi.** Market tank `105%` kehti hai, aur uska paani kinaare se bahar chala jaata hai.
- **`percent <= 25`.** "25 se kam" me khud 25 nahi aata. Temple road par theek 25 percent hai, use neela rehna hai.

## Poora solution

[[code-tabs]]
