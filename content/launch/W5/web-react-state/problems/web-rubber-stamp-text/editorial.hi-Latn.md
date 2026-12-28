## Idea

Shabd ek hi jagah rehte hain, state me. Field unhe dikhata hai aur stamp bhi unhe dikhata hai. Jis field ki `value` state se aati hai use **controlled field** kehte hain: key sirf badlav maangti hai, aur andar kya jaayega ye hamara code tay karta hai.

## Kadam dar kadam

**1. Shabdon ke liye ek state.**

```jsx
const [words, setWords] = useState("");
```

**2. Field ko value wahin se do.**

```jsx
<input value={words} onChange={handleChange} />
```

Dono chahiye. Akele `value` ke saath koi type hi nahi kar paata, kyunki React purane shabd wapas rakhta rehta hai.

**3. Rakhne se pehle shabdon ko saaf karo.** `event.target.value` wo text hai jisme nayi key aa chuki hai:

```jsx
function handleChange(event) {
  setWords(keepAllowed(event.target.value));
}
```

`@` type karo to saaf kiya hua text pehle jaisa hi hai. Isliye state wahi rehti hai, aur React field me purane shabd wapas rakh deta hai. Terahva letter bhi isi tarah bahar rehta hai.

**4. Stamp peeche aata hai.** Capital letters bas dikhane ka tareeka hain, isliye unhe wahin banao jahan dikhate ho: `words.toUpperCase()`. Khaali text par `YOUR TEXT` aata hai.

**5. Clear** bas `setWords("")` hai. Field aur stamp dono `words` padhte hain, isliye dono badalte hain.

## Aam galtiyan

- **Sirf stamp saaf hota hai.** Stamp sahi dikhta hai, par `@` field me khada rehta hai.
- **Field me `value` nahi hai.** Wo apna text khud rakhta hai, isliye Clear stamp ko theek karta hai aur field bhara chhod deta hai.
- **State me capital letters.** Tab field bhi chhote letters ko capital bana deta hai. Jo type hua wahi rakho, aur sirf stamp ke liye badlo.
- **Stamp ke liye doosri state.** Ab har handler ko `YOUR TEXT` yaad rakhna padta hai. Yahan Clear ne yaad rakha, par Backspace se field khaali karne par stamp khaali reh gaya.

## Poora solution

[[code-tabs]]
