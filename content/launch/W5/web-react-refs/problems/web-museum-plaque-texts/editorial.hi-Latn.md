## Idea

Text katega ya nahi, ye width, font aur uske size par bhi tika hai, sirf text par nahi. Isliye andaza mat lagao: naapo. Jis element ka overflow chhupa hai wo do heights jaanta hai. `clientHeight` wo hai jo dikhti hai, `scrollHeight` wo jo poore content ko chahiye. Doosri badi hai to kuch kata hua hai.

Iske liye element hi chahiye, aur ref wahi deta hai.

## Kadam dar kadam

**1. Naapo, aur dekhte raho.** `ResizeObserver` apna function ek baar shuru me bulata hai aur phir har baar jab element ka size badalta hai. Wajah kuch bhi ho: patli window, bade letters, doosra layout.

```jsx
function watch(paragraph) {
  const observer = new ResizeObserver(() => setCut(paragraph.scrollHeight > paragraph.clientHeight));
  observer.observe(paragraph);
  return () => observer.disconnect();
}
```

**2. Function ko hi ref banao.** React use element ke saath bulata hai, aur element chhootne par wo function bulata hai jo isne lautaya tha. Shuru karna aur saaf karna saath khade hain.

```jsx
<p className={open ? "plaque-text" : "plaque-text held"} ref={open ? null : watch}>{text}</p>
```

**3. Sirf band plaque ko naapo.** Khule text ko jitni height chahiye mil jaati hai, isliye dono numbers barabar hain. Use naapoge to jawab aayega "kata nahi", aur band karne wala button chala jaayega. Ref `null` ho to khule plaque ko koi nahi dekhta.

**4. Button dikhao** jab `open || cut` ho.

`watch` har draw par naya function hai, isliye React purane dekhne wale ko chhod kar naya shuru karta hai. Kuch plaques ke liye iska kharcha pata bhi nahi chalta.

## Wo line jo chhod deti hai

`return () => observer.disconnect()` hata do, to pehle hi badlaav par page toot jaata hai. Jo ref function kuch nahi lautata, use element chhootne par ek baar aur `null` ke saath bulaya jaata hai, aur `null` ko koi dekh nahi sakta. `if (paragraph === null) return;` ise chup kara dega, aur asli galti chhupa dega: purane dekhne wale ko kisi ne rukne ko nahi kaha. Ye koi check nahi dekh sakta. Isliye aadat rakho: jo ref me shuru karte ho, use uske lautaye function me roko, tab bhi jab **Hide Room 1** poora plaque hata de.

## Aam galtiyan

- **`text.length > 250`.** Laptop par sahi, phone par galat, bade letters ke saath phir galat.
- **Ek hi baar naapna.** Jawab sirf pehli width ke liye sach hai.
- **Window ka `resize` sunna.** Large text paragraph ko badalta hai, window ko nahi.
- **Khule plaque ko naapna.** `Show less` theek tab gayab hota hai jab uski zaroorat hai.
- **Band hote waqt na naapna.** Plaque khula tha aur page chauda ho gaya, to purana jawab wahin pada hai. Yahan plaque band hote hi dekhne wala naye sire se shuru hota hai, isliye wo naapta hai.

## Poora solution

[[code-tabs]]
