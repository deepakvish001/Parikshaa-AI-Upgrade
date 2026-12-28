## Idea

Sirf do cheezein yaad rakho: branch, jo select ke paas hai, aur page ka number, `page` me. Rows, range aur buttons sab inhi se nikalte hain. Isliye buttons `page` badalte hain, aur baaki kaam `render` karta hai.

## Kadam-kadam

**1. Pehle filter, phir kaato.** Pehle branch ke students, phir is page ke das:

```js
const start = (page - 1) * PAGE_SIZE;
const shown = chosen.slice(start, start + PAGE_SIZE);
```

`slice` list ke end par khud ruk jaata hai, isliye page 5 par 7 students hain.

**2. Pages gino.** `Math.ceil(chosen.length / PAGE_SIZE)` upar round karta hai: 47 se 5, 11 se 2, 10 se 1.

**3. Range likho.** Log 1 se ginte hain, isliye wo `start + 1` se shuru hoti hai. Khatam hoti hai `start + shown.length` par, jo chhote page ke liye bhi sahi hai.

**4. Buttons set karo.** `page >= lastPage` ho to `Next` band hai. `>=` Mining ke liye zaroori hai: wahan `lastPage` 0 hai aur `page` 1.

**5. Nayi branch page 1 se shuru.** Banane se pehle `page = 1` karo.

## Aam galtiyan

- **Pages ke liye `Math.floor`.** 47 se 4 aata hai. `Next` seat 40 par ruk jaata hai, aur saat students ko apna naam kabhi nahi milta.
- **`Math.floor` plus ek.** 47 se 5 aata hai, jo sahi hai, par 10 se 2 aata hai, aur doosra page khaali hota hai.
- **Purana page reh jaata hai.** Page 3 se Mechanical par jao to list khaali hai aur range kehti hai `Showing 21 to 20 of 11`.
- **Hamesha das zyada.** Tab aakhri page kehta hai `Showing 41 to 50 of 47`.

## Poora solution

[[code-tabs]]
