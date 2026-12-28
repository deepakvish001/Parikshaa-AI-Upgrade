Nayi lift me ek panel hai jisme har floor ki ek row hai: wahan kya hai, aur ek button. Buttons bane hue hain, par lift hilti nahi. **`floor-panel.jsx` me `FloorPanel` ke buttons ko chalao.** Baaki files fixed hain.

`FloorPanel` ko do props milte hain:

- `floors` floors ki list hai. Har ek me `sign` (`"0"`, `"2"`, `"B1"`) aur `place` hai.
- `onGo` ek function hai. Floor ke sign ke saath `onGo(sign)` call karo aur lift wahan jaati hai. Screen floor dikhati hai aur trips me 1 jodti hai.

Page ko ye karna hai:

- **Kisi bhi click se pehle** screen par `Where to?` aur `Trips: 0` likha hai.
- Button par click lift ko **usi row ke floor** par bhejta hai. Ek click matlab ek trip.
- Jagah ke naam par click karne se kuch nahi hota. **Sirf button** lift ko bulata hai.
- Rows jaisi hain waisi rakho: har floor ki ek `li`, diye gaye order me, `Floor 2` jaise button ke saath.

Sabse neeche ka button taiyaar hai aur tumhe doosri building me le jaata hai, jahan signs alag hain. Wahan bhi sab chalna chahiye.

**Example.** Clinic building me `Floor 2` par click karo: screen par `Floor 2: Eye doctor` aur `Trips: 1` aata hai.
