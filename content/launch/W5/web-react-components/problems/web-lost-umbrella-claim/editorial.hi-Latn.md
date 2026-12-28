## Idea

Box khula hai ya nahi, ye do log jaante hain: page, apni state me, aur browser, `<dialog>` me. Dono ko hamesha ek hi baat kehni chahiye. Jab `open` badalta hai, component browser ko batata hai. Jab browser `Escape` par box khud band karta hai, component page ko batata hai.

## Kadam dar kadam

**1. Page se browser tak.** `showModal()` ek command hai, isliye wo us effect me jaata hai jo `open` ke saath chalta hai:

```tsx
useEffect(() => {
  const dialog = box.current;
  if (!open || dialog === null) return;
  dialog.showModal();
  return () => dialog.close();
}, [open]);
```

`open` khatam hone par React lautaya hua function chalata hai. Baaki browser karta hai: peeche ka page focus nahi leta, pehla field use paata hai, aur `close()` use button ko wapas deta hai.

**2. Browser se page tak.** `<dialog onClose={onClose}>`. `close` event har baar band hone par aata hai, band kisi ne bhi kiya ho.

**3. Har baar naya form.** `{open && <ClaimForm … />}` box band hone par form ko page se hata deta hai. Agli baar naya form banta hai, khaali field ke saath aur bina message ke. Saaf karne ke liye koi line nahi likhni padti.

**4. Claim ke baad focus kahan jaaye.** Tab button ja chuka hai, isliye browser ko focus dene ke liye kuch nahi milta. Kholne se pehle button yaad rakho. Agar wo ab page par nahi hai, to heading lo:

```tsx
if (!opener?.isConnected) rest.current?.focus();
```

**5. Har box ki apni id.** Page par chaar box hain. `useId()` har heading ko uski apni id deta hai.

## Aam galtiyan

- **Page ko nahi bataya.** `Escape` ke baad page ab bhi samajhta hai ki umbrella claim ho raha hai. `Claim` phir dabane par wahi value set hoti hai, isliye kuch nahi badalta aur box nahi khulta.
- **Form hamesha rehta hai.** Uski state band box me zinda rehti hai, aur agle insaan ko purana naam dikhta hai.
- **Fixed id, jaise `claim-title`.** Browser us id wala pehla element leta hai, isliye har box ka naam `Claim: Black umbrella` ho jaata hai.
- **Claim ke baad focus ki koi jagah nahi.** Keyboard wala insaan page ke upar se phir shuru karta hai.
- **Sirf `autoFocus`.** React ise tab chalata hai jab field banta hai. Us waqt dialog band hota hai, isliye yahan iska asar nahi hota. Field bas box ki pehli cheez hai.

## Poora solution

[[code-tabs]]
