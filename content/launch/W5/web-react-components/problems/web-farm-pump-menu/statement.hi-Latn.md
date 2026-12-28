Kisanon ki cooperative apne pumps ek page se chalati hai. Har ek ka `Actions` button hai, par koi menu nahi khulta. **`action-menu.tsx` me `ActionMenu` likho.** Baaki files fixed hain; props `menu-types.ts` me hain.

**Button** ka naam wahi rehta hai, `label`. Uspar `aria-haspopup="menu"` hai, aur `aria-expanded` menu khula ho to `"true"` hai, warna `"false"`.

| Button par | |
|---|---|
| click, `Enter`, `Space`, `ArrowDown` | menu kholta hai, focus pehle item par |
| `ArrowUp` | kholta hai, focus aakhri item par |
| khule hone par click | band karta hai |

**Menu** par `role="menu"` hai, aur wo page me sirf khula hone par hota hai. `action` ek `menuitem` hai; `check` ek `menuitemcheckbox` hai, jiska `aria-checked` `"true"` ya `"false"` hai. Item ka naam uska label hai.

| Menu me | |
|---|---|
| `ArrowDown`, `ArrowUp` | agla ya pichla item, gol ghoom kar |
| `Escape` | band, focus button par |
| `Tab` | band, focus page ke agle element par |
| bahar click | band; doosre pump ke button par ek click uska menu khol bhi deta hai |

**Chunna**, click, `Enter` ya `Space` se

- Action `onSelect` bulata hai aur menu band karta hai, focus button par.
- Check `onChange` ko nayi state ke saath bulata hai. `Enter` menu band bhi karta hai, focus button par; click ya `Space` use khula chhodta hai, focus item par.
- `disabled` item par `aria-disabled="true"` hai. Arrows us tak pahunchte hain. Use chunne se kuch nahi badalta: menu khula rehta hai, focus usi par.

`Remove pump` ke baad page focus hilata hai: agle pump ke button par, warna pichle par, warna heading `No pumps left` par.

Type error ke saath Submit pass nahi hota.

**Example.** `North well` ke liye `Stop` chuno: `#note` kehta hai `North well is stopped`, aur pehla item ab `Start` hai.
