## Idea

Sirf ek cheez yaad rakho: step ka number. Jo type hua wo fields me hai hi, aur baaki sab nikala ja sakta hai: kya dikhta hai, kaunse buttons hain, summary, guardian poocha jaata hai ya nahi.

## Kadam-kadam

**1. Ek function step dikhata hai.** `goTo(number)` sections, list, buttons, summary aur focus set karta hai. `Next`, `Back` aur `Change` sirf use bulate hain. Isliye kisi ek raaste me kuch chhoot nahi sakta.

**2. Ek step jaancho.** `FIELDS[step]` uske fields batata hai. `filter` sabko jaanchta hai, aur pehle galat field ko focus milta hai.

**3. Guardian ke baare me ek hi sawaal.**

```js
const needsGuardian = () => [15, 16, 17].includes(Number(valueOf("age")));
```

Row, jaanch aur summary, teeno isi function se poochte hain, isliye wo hamesha ek hi baat kehte hain. Purana number apne chhupe field me pada reh sakta hai.

**4. Enter.** Enter form bhejta hai, step 1 se bhi. Isliye handler pehle step dekhta hai:

```js
if (step < LAST) {
  goNext();
  return;
}
```

Par usse pehle browser saare `required` fields dekhta hai, dikhein ya na dikhein. `form.noValidate = true` ise band karta hai, kyunki messages hamare hain.

## Aam galtiyan

- **Browser ki jaanch chaalu rehti hai.** Step 1 me Enter ko khaali `#room` milta hai, jo chhupa hai. Form nahi jaata aur page kuch nahi dikhata; Chrome sirf console me ek line likhta hai.
- **Ye poochna ki phone field me text hai ya nahi.** Asha ab 19 ki hai, aur summary ab bhi `9876543210` dikhati hai.
- **Har `submit` ko aakhri maan lena.** Naam ke baad Enter dabate hi `Form sent for Farah`, na age, na room.
- **Step badalne ke baad `focus()` nahi.** Step 3 par jaate hue dabaya hua `Next` chhup jaata hai aur focus kho jaata hai. Screen reader wale ko pata nahi chalta ki naya step aa gaya.

## Poora solution

[[code-tabs]]
