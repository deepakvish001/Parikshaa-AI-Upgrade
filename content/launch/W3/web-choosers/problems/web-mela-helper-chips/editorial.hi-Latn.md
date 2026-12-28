## Idea

Yaad rakhne ki ek hi list hai: `chosen`. Chips uski tasveer hain, suggestions wo sab log hain jo usme nahi hain, aur limit uski length hai. Sirf yahi list rakho, to kuch bhi aapas me alag nahi pad sakta.

## Kadam-kadam

**1. Suggestions ko nikaalo, store mat karo.**

```js
() => people.filter((name) => !chosen.includes(name))
```

`suggest` har key par ye poochhta hai. Hataya hua naam apne aap laut aata hai, aur apni purani jagah par, kyunki `people` kabhi badla hi nahi.

**2. Ek function list badalta hai.** `setChosen(names)` nayi list rakhta hai, chips banata hai, `field.readOnly` set karta hai aur note likhta hai. Jodna matlab `[...chosen, name]`, hatana matlab ek `filter`.

**3. Focus ko nayi jagah do.** Dabaya hua button apne chip ke saath gayab ho jaata hai. Pehle uski jagah yaad rakho:

```js
const near = chips.children[at] ?? chips.lastElementChild;
(near?.querySelector("button") ?? field).focus();
```

Hatane ke baad agla chip usi jagah `at` par hota hai. Wahan kuch na ho to aakhri chip hi pichhla wala hai. Koi chip hi na ho to focus field leta hai.

**4. Backspace do baar.** Jo text mitane ke liye Backspace dabaye rakhta hai, wo chips tak pahunch jayega. Isliye pehli baar sirf nishaan lagta hai:

```js
if (event.key !== "Backspace" || field.value !== "" || chosen.length === 0) return;
```

`keydown` akshar mitne se pehle aata hai. Isliye jo press aakhri akshar mitata hai use ab bhi text milta hai, aur wo nishaan nahi lagata.

**5. Nishaan chupchaap hatao.** `input` aur `blur` `setMarked(false)` bulate hain, jo ek class aur note badalta hai. Use chips dobara nahi banane chahiye: cross dabane par pehle `blur` aata hai, aur usi pal button badal gaya to uska click kho jaata hai.

## Aam galtiyan

- **Limit par `disabled`.** Disabled field focus chhod deta hai aur koi key nahi sunta, isliye Backspace theek tab band hota hai jab uski zaroorat hai. `readonly` field dono rakhta hai.
- **`people` se naam nikaal lena.** Hatane par wo ant me wapas jodte hain, aur order kho jaata hai.
- **Bina naam ka cross.** Chaar buttons jo sab "button" bolte hain ye nahi batate ki wo kise hatate hain.
- **Nishaan reh jaana.** Koi type karta hai, text mitata hai, ek baar aur dabata hai, aur helper bina chetavni ke chala jaata hai.

## Poora solution

[[code-tabs]]
