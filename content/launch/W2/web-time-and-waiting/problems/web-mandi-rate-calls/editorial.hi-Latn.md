## Idea

Dono hisse kehte hain "itni baar nahi", par dono ki chaahat alag hai.

- **Typing:** sirf *aakhri* text ka matlab hai, isliye insaan ke rukne tak intezaar karo. Ise **debounce** kehte hain.
- **Refresh:** insaan ko jawab *abhi* chahiye, isliye pehla press jaane do aur phir thodi der darwaza band kar do. Ise **throttle** kehte hain.

Dono ko badal do to page ajeeb lagta hai: intezaar karne wala Refresh kharab lagta hai, aur pehle letter par poochhne wali typing `o` poochhti hai.

## Kadam-kadam

**1. Khamoshi ka intezaar karo.** Har key pichhla intezaar radd karke naya shuru karti hai. Sirf aakhri key ke baad wala intezaar poora ho paata hai:

```js
clearTimeout(typing);
typing = setTimeout(() => askRates(text), 2000);
```

**2. Text dekhne se pehle radd karo.** `clearTimeout(typing)` function ki pehli line hai, khaali text ki jaanch se pehle. Koi `o` type karke hata de, to `o` ka intezaar bhi jaana chahiye. `trim()` se sirf spaces wala field khaali gina jaata hai.

**3. Refresh ke peeche darwaza band karo.** Ek `true` ya `false` kaafi hai:

```js
if (text === "" || resting) return;
askRates(text);
resting = true;
setTimeout(() => { resting = false; }, 10000);
```

`resting` true ho to press pehli line par hi laut jaata hai. Wo koi timer shuru nahi karta, isliye aaraam ka time lamba nahi hota, aur baad ke liye kuch nahi bachta.

**4. Dono ko milao.** `onion` type karo aur ek second baad Refresh dabao. Page turant poochhta hai, aur intezaar wala sawaal wahi baat phir poochhega. Isliye Refresh bhi `clearTimeout(typing)` bulata hai.

## Aam galtiyan

- **`clearTimeout` ke bina `setTimeout`.** Tab har key phir bhi poochhti hai, bas 2 seconds baad. Paanch letters, paanch calls.
- **Radd karne se pehle khaali text par laut jaana.** Table saaf hota hai, aur 2 seconds baad purana jawab use phir bhar deta hai.
- **Har press par 10 seconds phir se shuru karna.** Jo har do-teen second me tap karta rahe use naye rates kabhi nahi milte.
- **Dono ke liye ek hi timer variable.** Tab key Refresh ka aaraam radd kar deti hai, ya Refresh ko pata nahi chalta ki wo kya radd kar raha hai.

## Poora solution

[[code-tabs]]
