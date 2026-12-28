## Idea

Key ka event us element se shuru hota hai jis par focus hai, aur upar `document` tak jaata hai. Wahan ek `keydown` listener har key sunta hai. Use teen sawaalon ka jawab dena hai: kya koi type kar raha hai, key kaunsi hai, aur kya saath me `Shift` daba hai?

## Kadam-kadam

**1. Text field ko chhedo mat.** `event.target` wo element hai jis par focus hai:

```js
if (event.target === notes) return;
```

**2. `Shift` ko arrow ki apni branch ke andar poochho.** `event.key` `Shift` ke saath bhi aur bina bhi `"ArrowRight"` hi hota hai. Dono ka farak sirf `event.shiftKey` batata hai:

```js
if (event.key === "ArrowRight") goTo(event.shiftKey ? nextChapter() : current + 1);
```

**3. Talk ke andar raho.** `goTo` number ko 0 aur aakhri ke beech rakhta hai, isliye kisi key ko kinaaron ki alag jaanch nahi chahiye.

**4. Sirf wahi roko jo use karte ho.** Jaanch ki chain `else return;` par khatam hoti hai. Uske baad `event.preventDefault()` aata hai, isliye wahan tak sirf hamari keys pahunchti hain. `End` ab scroll nahi karta, aur `Tab` chalta rehta hai.

**5. Browser ki keys browser ko do.** `event.ctrlKey`, `event.altKey` aur `event.metaKey` (Mac par Cmd) `shiftKey` ki tarah hi chalte hain. `Alt` + `ArrowLeft` kai browsers me ek page peeche jaata hai, aur `Ctrl` + `b` browser ya system ka hai. Solution teenon ke liye pehle hi return kar deta hai. Checks inhe daba nahi sakte; khud try karo.

## Aam galtiyan

- **Sirf `"b"` se milana.** `Shift` ya Caps Lock ke saath key `"B"` hoti hai, aur screen chamakti rehti hai. `toLowerCase()` dono ko sambhalta hai.
- **Saada arrow pehle.** `if (key === "ArrowRight")` `Shift` ke saath bhi sach hai, isliye baad wali `Shift` ki jaanch tak code pahunchta hi nahi. Slide 1 se wo 5 ki jagah 2 par pahunchta hai.
- **Target ko na dekhna.** `Notes` me `baadal` likhte hi screen kaali ho jaati hai, aur akshar `b` gayab hota hai.
- **Har key par `preventDefault()`.** `Tab` mar jaata hai, aur keyboard se koi `Notes` tak nahi pahunchta.

## Poora solution

[[code-tabs]]
