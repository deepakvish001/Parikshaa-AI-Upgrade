## Idea

Har part ko do pal jaanne hain: focus aaya, focus gaya. `focus` aur `blur` sirf field ko khud batate hain, kyunki wo bubble nahi karte. Unke judwa `focusin` aur `focusout` bubble karte hain, isliye `<fieldset>` par listeners ka ek joda uske saare fields sunta hai.

Par wo field se field jaane par har baar bhi aate hain. Sawaal hamesha yahi hai: kya is kadam ka doosra sira usi part me hai?

## Kadam-kadam

**1. Doosra sira poochho.** `focusin` me `event.relatedTarget` wo element hai jahan se focus aata hai. `focusout` me wo element hai jahan focus jaata hai. Dono me wahi ek line hai:

```js
if (part.contains(event.relatedTarget)) return;
```

Iske baad ka code tabhi chalta hai jab koi sach me aata ya jaata hai.

**2. Kahin nahi yaani `null`.** Khaali jagah par click ke baad focus kisi element par nahi jaata, aur `relatedTarget` `null` hota hai. `part.contains(null)` seedha `false` hai, isliye bina kisi alag jaanch ke ye bhi nikalna hi gina jaata hai.

**3. Har part ka apna counter.** `let visits = 0` `forEach` ke andar hai, isliye har part ka apna hai.

**4. Faisla nikalte waqt.** `every` poochhta hai ki har `[required]` field me spaces se zyada kuch hai ya nahi. Ye `<select>` ke liye bhi chalta hai: `Choose one` ki value `""` hai.

## Aam galtiyan

- **Fieldset par `focus` ya `blur`.** Wo kabhi nahi aate, kyunki focus andar ke field par padta hai. Nikalne ke liye `blur` lagao to pehla part hamesha marked rehta hai aur uska faisla kabhi nahi hota.
- **Har `focusin` ko ginna.** `PNR number` se `Coach and berth` jaane par page 1 ki jagah `Visits: 2` kehta hai.
- **`event.relatedTarget.closest(…)`.** Field se field tak theek hai, par `null` ka koi `closest` nahi hota. Khaali jagah par click se `TypeError` aata hai, aur part marked hi rehta hai.
- **Har `focusout` par faisla.** Pehle field ke baad hi `Not finished` aa jaata hai, jabki insaan abhi usi part me kaam kar raha hai.

## Poora solution

[[code-tabs]]
