## Idea

Page par teen cheezein is par tiki hain ki kaunsi seats chuni hain: rang, summary aur seema. Har ek apna alag hisaab rakhe to ek din wo aapas me mel nahi khaayenge. Isliye sach **ek hi jagah** rakho, aur har baar wahin se padho. Buttons ke paas aisi jagah pehle se hai: `aria-pressed`.

## Kadam-kadam

**1. Button se poochho.**

```js
const isPicked = (seat) => seat.getAttribute("aria-pressed") === "true";
```

Ye attribute class se zyada kaam ka hai. Screen reader kehta hai "B3, toggle button, pressed", aur diya hua CSS isi se hara rang lagata hai.

**2. Summary seats se banao.** `seats` `querySelectorAll` se bana hai, isliye wo page ke order me hai:

```js
const names = seats.filter(isPicked).map((seat) => seat.textContent);
```

Filter order nahi badalta. `B3` par pehle click hua ho tab bhi naam `A1, B3` aate hain, aur kuch sort nahi karna padta. Total hai naamon ki ginti guna daam.

**3. Badalne se pehle faisla karo.** Pehle dekho ki ye click kya karna chahta hai. Seema sirf nayi seat chunne se toot sakti hai:

```js
const pick = !isPicked(seat);
if (pick && seats.filter(isPicked).length === MAX) {
  message.textContent = `You can pick at most ${MAX} seats`;
  return;
}
```

`return` sab kuch waisa hi chhod deta hai, aur "kuch nahi badalta" ka yahi matlab hai.

**4. Message wahin saaf karo jahan badlaav hota hai.** Jaanch ke baad attribute lagao, message khaali karo aur summary likho.

**5. Keyboard muft hai.** Asli `<button>` Enter aur Space ko `click` bana deta hai. Koi key event nahi chahiye.

## Aam galtiyan

- **Naamon ko list me push karna.** List me clicks ka order hota hai, aur wo ek doosra sach hai jise sahi rakhna padta hai.
- **Seema pehle jaanchna.** Tab teen seats chuni hon to koi seat chhootti hi nahi: passenger phans jaata hai.
- **Message jo rukta hai.** Do seats chuni hon aur wo "at most 3" kahe, to log page par bharosa chhod dete hain.
- **Sirf class.** Seat hari dikhti hai, par jo rang nahi dekh sakta use koi farak sunai nahi deta.

## Poora solution

[[code-tabs]]
