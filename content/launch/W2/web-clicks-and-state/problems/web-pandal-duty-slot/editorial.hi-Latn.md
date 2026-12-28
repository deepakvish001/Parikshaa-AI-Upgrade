## Idea

Page ek hi baat kai jagah kehta hai: chip, button `#drop`, chhe cards aur badge. Par inke peeche **ek hi baat** hai: Asha ki duty kaun si hai. Us baat ko ek variable me rakho. Phir ek function likho jo usse poora page banaye. Click variable badalta hai aur function ko bulata hai, bas.

## Kadam-kadam

**1. Wo ek baat.** Ye ek card hai, ya `null` jab koi duty nahi:

```js
let mine = null;
```

**2. Har card banao, sirf click wala nahi.** Har card wahi sawaal poochhta hai: kya main hi wo hoon?

```js
for (const slot of slots) {
  const isMine = slot === mine;
  const needs = Number(slot.dataset.needs) - (isMine ? 1 : 0);
  slot.setAttribute("aria-pressed", String(isMine));
  slot.querySelector(".need").textContent = needs === 0 ? "Full" : `Needs ${needs}`;
}
```

Purane card ke liye alag se kuch nahi karna. Wo ab `mine` nahi raha, isliye use `"false"` aur apna poora number wapas milta hai. `data-needs` khud kabhi nahi badalta: hum use sirf padhte hain.

**3. Baaki page banao.** `drop.hidden = mine === null`, aur dono texts ke liye ek `if`.

**4. Click sirf nayi baat batata hai.** Teeno raaste usi chhote function se jaate hain:

```js
function choose(slot) {
  mine = slot;
  draw();
}
```

Card par click hai `choose(slot === mine ? null : slot)`, aur `#drop` hai `choose(null)`. Kal koi chauthi jagah bhi duty dikhaye to `draw` me ek line jodo, aur har click turant sahi hai.

## Aam galtiyan

- **Sirf click wali cheez badalna.** `#drop` header aur badge khaali karta hai, par card par nishaan reh jaata hai. Kai clicks aur kai jagah hon to ek jaldi hi chhoot jaati hai.
- **Page par ginti ghatana.** Har baar number se 1 ghataoge to kisi ko use wapas jodna bhi padega. Kuch badlaav ke baad wo galat ho jaata hai. Har baar `data-needs` se nikaalo.
- **Jagah ka naam milana.** Do cards ka naam Gate hai. Cards ko hi milao, unke naam ko nahi.
- **Apna card bhoolna.** Wahan doosra click duty chhodta hai.

## Poora solution

[[code-tabs]]
