## Idea

Page ke field ke baare me do baatein. `value` sirf kuch elements me hoti hai, isliye TypeScript jaanna chahta hai ki ye input hai. Aur input ki `value` hamesha text hoti hai, usme kuch bhi likha ho (`type="number"` me bhi): `"2" + "3"` hai `"23"`.

## Kadam dar kadam

**1. Batao ki kaunsa element dhoondh rahe ho.** `document.querySelector("#kurta")` sirf `Element` ka vaada kar sakta hai, aur saade `Element` me `value` nahi hoti. Search me kism ka naam likho:

```ts
const kurta = document.querySelector<HTMLInputElement>("#kurta");
```

Result `HTMLInputElement | null` hai. `null` ko file ka `if` pehle se sambhalta hai.

**2. Agla error padho.** Ab `value` pata hai, to TypeScript aage dekhta hai: `Argument of type 'string' is not assignable to parameter of type 'number'`. Yahi page ke 23 metre hain. `billText` apne do numbers ko `+` se jodta hai, aur texts ke beech `+` unhe bagal me rakh deta hai.

**3. Number banane se pehle text dekho.** `Number("")` `0` hai, aur uske baad koi nahi bata sakta ki field khaali tha ya sach me `0` tha. Isliye khaali ka test pehle, text par hi:

```ts
if (kurta.value === "" || salwar.value === "") {
  result.textContent = "Write both lengths.";
  return;
}
```

**4. Phir dono ko number banao.** `Number("0.5")` `0.5` hai, aur bill sahi hai.

## Aam galtiyan

- **Bina test ke `Number`.** Errors gaye, par khaali salwar ka bill 0 metre ka ban jaata hai.
- **Number par test.** `first && second` `0` par bhi false hai, aur jise sirf kurta chahiye use message milta hai.
- **`parseInt`.** Wo point par ruk jaata hai: `2.5` aur `0.5` se 2 metre bante hain.
- **`as HTMLInputElement`.** Page theek dikhta hai, par us shabd par bharosa hota hai, jaanch nahi. Yahi aadat baad me asli galti chhupati hai.

## Poora solution

[[code-tabs]]
