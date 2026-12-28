## Idea

Text saaf karna aasaan aadha hai. Doosra aadha ye: script field me nayi `value` likhe to browser cursor ko **ant** me rakh deta hai. Insaan beech me tha, isliye script ko cursor wapas rakhna hai, aur sahi jagah par, kyunki kuch characters hat chuke ho sakte hain.

## Kadam-kadam

**1. Text saaf karo.** Pehle capital, phir jo capital letter ya digit nahi hai wo sab hatao:

```js
const tidy = (text) => text.toUpperCase().replace(/[^A-Z0-9]/g, "");
```

Square brackets ke andar `^` ka matlab hai "inme se koi nahi", aur `g` ka matlab "har ek, sirf pehla nahi".

**2. Cursor ki jagah kahan hai?** `plate.selectionStart` batata hai ki cursor se pehle kitne characters hain. Theek utna aage ka hissa lo aur use bhi saaf karo. Uski nayi length hi nayi jagah hai:

```js
const before = tidy(plate.value.slice(0, plate.selectionStart));
```

Maan lo field me pal bhar ke liye `MH 12` hai, aur cursor space ke peeche hai. Aage ka hissa `MH ` ban jaata hai `MH`, isliye cursor jagah 2 par jaata hai.

**3. Likho, phir cursor rakho.** `setSelectionRange(start, end)` text ka ek hissa select karta hai. Dono baar wahi number do to kuch select nahi hota, bas cursor wahan khada hota hai:

```js
plate.value = number;
plate.setSelectionRange(before.length, before.length);
```

`selectionStart` ko value likhne se **pehle** padho. Baad me wo ant ban chuka hota hai. Text pehle se saaf ho to kuch likhna hi nahi hai.

**4. Poora hai kya?** Pattern `/^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/` niyam jaisa hi padha jaata hai: `{2}` yaani do baar, `{1,2}` ek ya do baar. `^` aur `$` use poore text par baandhte hain.

## Aam galtiyan

- **Sirf value set karna.** Ant me type karo to sab sahi dikhta hai. Beech ka sudhaar bikhar jaata hai: pehla letter apni jagah, doosra ant me.
- **Purana number hi wapas rakhna.** Jo space hat gaya, uske baad cursor ek jagah aage khada hota hai.
- **Pattern me `$` na hona.** `MH12AB12345` poora gina jaata hai.
- **Sirf space hatana.** Log dash aur dot bhi type karte hain.

## Poora solution

[[code-tabs]]
