## Idea

List ko naye sire se banana aasaan aur bharosemand hai, bas ek nuksaan hai: jis button par focus tha wo chala gaya, aur focus wapas page par gir jaata hai. Isliye har baar banane ke baad use sahi **naye** button par rakho. Button ko uske matlab se yaad rakho, yaani family aur action se, uski jagah se nahi.

## Kadam-kadam

**1. Rows aur buttons par nishaan lagao.** Row par `data-id` hai, button par `data-action`. `render` ke baad dono phir mil jaate hain.

**2. Family aur action se focus karo.**

```js
if (!button.disabled) button.focus();
else row.querySelector("button:enabled").focus();
```

`disabled` button focus nahi le sakta. Tab row ka pehla chalu button `−` aur `+` me se doosra wala hai, kyunki `Remove` sabse aakhir me hai.

**3. Remove me jagah dekhni hai.** Is family ka ab koi button nahi hai. Pehle dikh rahe order me uski jagah note karo, phir dekho ab wahan kaun hai:

```js
const next = left[place] ?? left.at(-1);
```

Wahan koi na ho to aakhri family hati thi, aur `left.at(-1)` nayi aakhri family hai. Wo bhi na ho to focus heading leti hai.

## Aam galtiyan

- **Sirf dobara banana.** Ek `+` ke baad focus khud page par hai, aur agla Enter kuch nahi karta.
- **Position se focus.** Banerjee family chauthi se teesri hoti hai, aur focus Sharma family ke `+` par hai. Agla Enter galat family ko plate de deta hai.
- **`disabled` button par focus.** D'Souza family 2 se 1 par aati hai, `focus()` kuch nahi karta, aur focus kho jaata hai.
- **List ka end bhoolna.** Toppo family sabse aakhir me hai. Use hatao to focus kahin nahi rehta.

## Poora solution

[[code-tabs]]
