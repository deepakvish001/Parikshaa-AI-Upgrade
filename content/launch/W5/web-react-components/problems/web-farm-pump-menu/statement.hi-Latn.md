Cooperative ke pumps ka `Actions` button abhi koi menu nahi kholta. **`action-menu.tsx` me `ActionMenu` likho.** Baaki files fixed hain; `menu-types.ts` me props hain.

**Button** ka naam wahi rehta hai, `label`. Uspar `aria-haspopup="menu"` hai, aur `aria-expanded` menu khula ho to `"true"` hai, warna `"false"`.

| Button par | |
|---|---|
| click, `Enter`, `Space`, `ArrowDown` | menu kholta hai, focus pehle item par |
| `ArrowUp` | kholta hai, focus aakhri item par |
| khule hone par click | band karta hai |

**Menu** par `role="menu"` hai, aur wo page me sirf khula hone par hota hai. `action` ek `menuitem` hai; `check` ek `menuitemcheckbox` hai, jiska `aria-checked` `"true"` ya `"false"` hai. Uska naam `label` hai.

| Menu me | |
|---|---|
| `ArrowDown`, `ArrowUp` | agla ya pichla item, gol ghoom kar |
| `Escape` | band, focus button par |
| `Tab` | band, focus page ke agle element par |
| bahar click | band; doosre pump ke button par ho to uska menu khulta bhi hai |

**Chunna**, click, `Enter` ya `Space` se

- Action `onSelect` bulata hai aur menu band karta hai, focus button par.
- Check `onChange` ko nayi state ke saath bulata hai. `Enter` action ki tarah menu band bhi karta hai; click ya `Space` use khula chhodta hai, focus item par.
- `disabled` item par `aria-disabled="true"` hai. Arrows us tak pahunchte hain; use chunne se kuch nahi badalta, aur menu khula rehta hai, focus usi par.

`Remove pump` ke baad page khud focus hilata hai, jaise agle pump ke button par.

Type error ke saath Submit pass nahi hota.

**Example.** `North well` ke liye `Stop` chuno: `#note` kehta hai `North well is stopped`, aur pehla item ab `Start` hai.
