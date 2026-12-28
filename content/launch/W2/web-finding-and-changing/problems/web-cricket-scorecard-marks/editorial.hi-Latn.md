## Idea

Ek element par ek saath kai classes ho sakti hain. `row.classList` se tum unme se **ek** ko laga ya hata sakte ho, baaki waisi hi rehti hain. Har nishaan ke liye ek sawaal poochho, "kya ye abhi sach hai?", aur jawab tay karta hai ki class rahegi ya nahi.

## Kadam-kadam

**1. Dono sawaal poochho.** Har jawab ko ek naam do:

```js
const isFifty = batter.runs >= 50;
const isDuck = batter.runs === 0 && batter.out;
```

Dono `true` ya `false` hain. Niyam ka "aur out ho" yahan `&&` ban jaata hai.

**2. Class lagao ya hatao.** `classList` ke teen methods tum aksar use karoge:

- `add("fifty")` class lagata hai. Pehle se ho to kuch nahi hota.
- `remove("fifty")` use hatata hai. Na ho to kuch nahi hota.
- `toggle("fifty", isFifty)` dono me se ek karta hai: `true` par lagata hai, `false` par hatata hai.

Hume teesra hi chahiye:

```js
row.classList.toggle("fifty", isFifty);
row.classList.toggle("duck", isDuck);
```

Row pehle kaisi thi, isse fark nahi padta. In do lines ke baad wo sahi hai, pehli baar bhi aur dasvi baar bhi. `captain` aur `keeper` ko koi nahi chhoota.

## Aam galtiyan

- **`row.className = "row fifty"`.** Ye saari classes naye sire se likh deta hai. Asha ki row sunehri ho jaati hai, par wo captain nahi rehti.
- **Sirf `add`.** First innings bilkul sahi dikhti hai. Second me Asha 0 par out hai aur uski row par ab bhi fifty ka nishaan hai.
- **Doosri value ke bina `toggle("fifty")`.** Tab wo class ko ulat deta hai: on, off, on. `First innings` ek baar aur dabao aur sunehra rang gayab, jabki 54 ab bhi 54 hai.
- **Sirf `runs === 0`.** Farah `0*` par hai. Wo out hui hi nahi, isliye ye duck nahi hai.

## Poora solution

[[code-tabs]]
