**Ghanti ke neeche wale notices ke liye `script.js` likho.** HTML, CSS pakke. `#bell` button aur `#notices` panel `#notice-box` me. Band panel par `hidden`.

**Kholna.** Bell click panel khole, agla band kare. Focus bell par. Bell ka `aria-expanded` khule me `"true"`, warna `"false"`.

**Band karna**

| User | Focus |
|---|---|
| `Escape`, focus kahin bhi | bell par |
| `#notice-box` ke bahar click | jahan click ne rakha, jaise search field |
| `Tab`/`Shift+Tab` se `#notice-box` chhode | agle element par, jaise `Profile` |

Band panel me `Escape` kuch nahi.

**`Mark as read`**

- Uska `<li>` hate, `#count` bacha dikhaye.
- Panel **khula rahe**, focus `#notices-title` par.
- Aakhri ke baad `#count` `0`, `#none` dikhe.

Panel ke andar click kabhi band na kare, saade text par bhi.

**Example.** Panel kholo, library notice read karo: khula, do notices, `#count` `2`. Search field click: panel band, turant type karo.
