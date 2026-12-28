## Idea

Har card apne hisson ko khud seedh me rakh sakta hai. Par card ko apne padosi ka kuch pata nahi, isliye do prices sirf kismat se ek line par aate hain. Ek row ke saare cards ke hisson ko **wahi rows** chahiye. Wo rows shelf ki hain, aur har card unhe udhaar leta hai: yahi `subgrid` hai.

## Kadam-kadam

**1. Shelf.** Columns aur cards ke beech ki jagah, jaise tum jaante ho:

```css
.shelf { display: grid; gap: 24px; }
```

600 px aur 960 px par do media queries 2 aur 4 columns banati hain.

**2. Card shelf ki chhah rows leta hai.** Har hisse ke liye ek:

```css
.plan {
  display: grid;
  grid-row: span 6;
  grid-template-rows: subgrid;
  row-gap: 10px;
}
```

`span 6` se card chhah rows gherta hai. `subgrid` kehta hai: meri apni rows mat banao, wahi chhah use karo. Ab prices ki row un sab cards ke liye ek hi hai jo saath-saath khade hain, aur uski oonchai sabse oonche price se aati hai. Cards ki agli line chhah nayi rows leti hai, isliye wo apna naap khud leti hai.

**3. Do alag gaps.** Subgrid apne parent ka gap le leta hai, yahan `24px`. Cards ke beech ye sahi hai, card ke andar zyada. `.plan` par apna `row-gap` sirf andar ka gap badalta hai.

**4. Jo hissa hai hi nahi.** Bina madad ke card ke hisse ek ke baad ek rows bharte jaate hain. Jis card me offer nahi, uski list tab offer wali row me khisak jaati. Isliye uske baad wale hisson ko batao ki unki jagah kahan hai:

```css
.perks { grid-row: 4; }
.small { grid-row: 5; }
.choose { grid-row: 6; }
```

Card ke andar ye numbers card ki apni pehli row se ginte hain. Isiliye ek hi rule cards ki har line me chalta hai.

Jab row ke kisi bhi card me offer na ho, jaise phone par, to wo row khaali hoti hai par uske dono taraf ke gaps rehte hain. Hamare page me wahan 34 px jagah hai. Ek seedhe rule ke liye ye chhoti keemat hai.

**5. States.** Radio card ke kaafi andar hai, aur `:has()` se card use dekh sakta hai:

```css
.plan:has(:checked) { background: #fff3e8; border-color: #e4572e; }

.plan:has(:focus-visible) { outline: 3px solid #12263a; outline-offset: 3px; }
```

Outline jagah nahi leta, isliye focus aane par card hilta nahi.

## Aam galtiyan

- **Button par `margin-top: auto`.** Buttons ek line par aa jaate hain, kyunki wo sabse neeche khade hain. Prices, lists aur small print ab bhi wahin shuru hote hain jahan unke upar ka text khatam hota hai.
- **Pixels me heights.** Tum 1024 px par full packs naap kar numbers likh sakte ho. Top-ups me ek naam zyada lamba hai, aur wo price par chadh jaata hai. Tablet par yahi numbers khaali jagah chhodte hain.
- **Offer ke baad row pakki nahi ki.** Tab Student Saver ki list baaki cards ke offer ke bagal me khadi hoti hai.
- **Outline sirf radio par.** Task poore card par maangta hai, aur counter ki screen par use dhoondhna kaafi aasaan hai.

## Poora solution

[[code-tabs]]
