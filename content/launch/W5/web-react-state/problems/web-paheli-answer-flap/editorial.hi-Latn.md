## Idea

Flap ko ek hi baat yaad rakhni hai: wo khula hai ya nahi? Jo baat page chalte waqt badalti hai, wo **state** hai. State badalne par React component ko phir chalata hai, aur page uske peeche badal jaata hai. Flap ke shabd aur button ke shabd, dono isi ek baat se nikalte hain.

## Kadam dar kadam

**1. React se kaho ki ise yaad rakhe.**

```jsx
const [open, setOpen] = useState(false);
```

`useState(false)` do cheezein deta hai: abhi ki value, aur use badalne wala function. `false` sirf pehli value hai.

**2. Page ko ise padhne do.** Do chhote faisle, dono `open` se:

```jsx
<p id="flap">{open ? answer : "Think first"}</p>
{open ? "Hide answer" : "Show answer"}
```

**3. Click par ise badlo.**

```jsx
<button type="button" onClick={() => setOpen(!open)}>
```

`!open` `false` ko `true` banata hai aur `true` ko `false`, isliye wahi ek line kholti bhi hai aur band bhi karti hai. Text ko hum khud kabhi nahi chhoote. Asli `button` Enter aur Space par bhi chalta hai, bina kisi extra kaam ke.

## Aam galtiyan

- **Saadharan variable.** `let open = false` ho to click variable badalta hai, par React ko pata nahi chalta, isliye kuch dobara nahi banta.
- **`setOpen(true)`.** Flap khulta hai aur phir kabhi band nahi hota.
- **Shabd jo badalte nahi.** Flap khul jaata hai, par button par `Show answer` hi rehta hai, kyunki uska text state ko nahi padhta.
- **Button ke shabd doosri state me.** `setOpen(!open)` ke turant baad `open` me purani value hi hoti hai, isliye button ek click peeche chalta hai.
- **Answer component me hi likh dena.** `A clay pot` sirf pehli paheli ke liye sahi hai. Prop `answer` lo.

## Poora solution

[[code-tabs]]
