## Idea

Text field aam taur par apna text apne paas hi rakhta hai. Tag use dekh nahi sakta. Isliye component text ko state me rakhta hai, aur field aur tag dono wahi ek state dikhate hain. Key state ko badalti hai, to dono saath badalte hain.

## Kadam dar kadam

**1. Text yaad rakho.** Shuru me kuch likha nahi hai, isliye state khaali text hai.

```jsx
const [name, setName] = useState("");
```

**2. Field ko state se jodo.** Iske do hisse hain:

```jsx
value={name} onChange={(event) => setName(event.target.value)}
```

`value` batata hai ki field kya dikhaye. `onChange` har key par chalta hai, aur `event.target.value` wo text hai jo ab field me hai. Dono hisse hon to field aur state hamesha ek hi baat kehte hain.

**3. Nikaalo ki tag kya kahega.** Ye naam se nikalta hai, isliye iski apni state nahi chahiye.

```jsx
const shown = name.trim() === "" ? "My brother" : name;
```

`trim()` ek copy deta hai jisme dono kinaron ke spaces nahi hote. Usme kuch na bache to naam likha hi nahi gaya. State khud isse nahi badalti.

**4. Clear.** Button ko bas state badalni hai. Field aur tag khud peeche aate hain.

```jsx
onClick={() => setName("")}
```

## Aam galtiyan

- **`onChange` hai par `value` nahi.** Likhna chalta hai, aur tag bhi peeche chalta hai. Par Clear sirf state khaali karta hai. Field uski sunta nahi, aur purana naam wahin rehta hai.
- **`onChange` ki jagah `onBlur`.** Phir tag tab tak rukta hai jab tak insaan field chhod na de.
- **Sirf `name === ""` dekhna.** Teen spaces khaali text nahi hain, isliye dukaan aisa tag chhaap deti hai jis par kuch nahi.
- **`setName(event.target.value.trim())`.** `Rohan` ke baad space dabate ho, aur space turant kat jaata hai. Agla shabd pehle se chipak jaata hai: `RohanBhaiya`. Jo likha gaya wahi rakho, aur trim sirf wahan karo jahan sawaal poochhte ho.

## Poora solution

[[code-tabs]]
