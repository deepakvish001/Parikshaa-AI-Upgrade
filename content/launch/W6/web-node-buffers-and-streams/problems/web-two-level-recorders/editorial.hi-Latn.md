## Idea

`write()` kabhi mana nahi karta. Wo reading le leta hai, stream ki memory me rakhta hai, aur ek ishaara deta hai: `true`, jagah hai, ya `false`, **zara ruko**. Jo nahi sunta, wo memory ko us sab se bhar deta hai jo dheeme side ne abhi kiya nahi. Jab stream intezaar wala kaam nipta leti hai, to `drain` bolti hai.

Ek recorder ho to `pipeline` ye sab tumhare liye karta hai. Yahan ek feed ke do hain, isliye tum haath se karte ho, aur phir failures bhi tumhare hain.

## Ek-ek kadam

**1. Sabko likho, bhare hue ikattha karo.**

```js
const full = recorders.filter((recorder) => !recorder.write(reading));
```

**2. Sabka ek saath intezaar karo.** Har `drain` ko ek hi pal se sunna shuru karo, `Promise.all` ke saath. Koi bhara nahi to intezaar bhi nahi.

**3. End ke do step hain.** `end()` sirf kehta hai ki aur kuch nahi aayega. `finish` kehta hai ki sab likha ja chuka hai.

**4. Failure ke liye ek promise.** Toota recorder na `drain` bhejta hai na `finish`, sirf `error`. Isliye har recorder ko shuru se suno, aur har intezaar us promise ke saath race ho.

**5. Chup feed.** `for await` agli reading ke liye ghanton ruk sakta hai. Feed ko destroy karne se wo intezaar khatam hota hai.

**6. Sab band karo** `catch` me, phir wahi error throw karo.

## Aam galtiyan

- **Ek ke baad ek `drain` ka intezaar.** Tum paper ka intezaar karte ho, tab tak disk `drain` bol deti hai aur koi sunta nahi. Phir tum hamesha ke liye ruke ho.
- **Pehle `drain` par aage badh jaana.** Dheema wala bharta jaata hai.
- **`true` ke baad `drain` ka intezaar.** Ho sakta hai wo kabhi na aaye.
- **`error` ka koi listener nahi.** Program khatam ho jaata hai.

## Poora solution

[[code-tabs]]
