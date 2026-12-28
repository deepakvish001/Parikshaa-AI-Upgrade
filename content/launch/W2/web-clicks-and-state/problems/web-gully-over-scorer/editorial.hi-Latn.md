## Idea

Sirf score pata ho to peeche jaana mushkil hai. Kya aakhri ball wide thi? Usse pehle strike par kaun tha? Isliye score rakho hi mat. **Balls ki list** rakho. Score, count aur strike sab usi se nikalte hain: pehli ball se poori list chalao. Phir `Undo` aasan hai. List se aakhri ball hatao aur chhoti list chalao.

## Kadam-kadam

**1. Page ko yaad hai** bas button ke texts ki ek list:

```js
const balls = [];
```

**2. List chalao.** Har number har baar zero se shuru hota hai:

```js
for (const ball of balls) {
  if (ball === "Wide") {
    runs += 1;
    continue;
  }
  legal += 1;
  if (ball === "Out") {
    wickets += 1;
    striker = BATTERS[wickets + 1];
  } else {
    runs += Number(ball);
    if (ball === "1" || ball === "3") [striker, partner] = [partner, striker];
  }
}
```

`continue` seedha agli ball par le jaata hai, isliye wide kabhi `legal` tak nahi pahunchti. Shuru me do batters andar hain, isliye pehla naya `BATTERS[2]` hai, aur pehle wicket ke baad wahi `wickets + 1` hai. Square brackets wali line do variables ki adla-badli karti hai.

**3. Draw karo.** Teeno texts likho, `li` elements dobara banao, aur `disabled` numbers se set karo: balls ke liye `legal === 6`, undo ke liye `balls.length === 0`. Har baar value do, `true` **ya** `false`. Tab chhathi ball ke baad undo karne par buttons apne aap khul jaate hain.

**4. Clicks bahut chhote hain.** Ball karti hai `balls.push(button.textContent)`, undo karta hai `balls.pop()`, jo aakhri wali hatata hai. Phir dono `draw()` bulate hain.

Chhe balls ho ya chhe sau, list itni jaldi chal jaati hai ki kisi ko pata nahi chalta.

## Aam galtiyan

- **Ghatakar undo karna.** Runs wapas aate hain, par strike galat batter ke paas rehti hai. `Out` ke baad aur bura hai: kisi ko nahi pata pehle kaun tha.
- **Sirf ek purani haalat yaad rakhna.** Ek undo chalta hai, teen nahi.
- **Wide ko ginna.** Over ek ball pehle khatam ho jaata hai.
- **Sirf `disabled = true` karna.** Undo ke baad bhi buttons band rehte hain.

## Poora solution

[[code-tabs]]
