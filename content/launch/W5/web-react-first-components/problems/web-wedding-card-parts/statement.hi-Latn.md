Meera aur Kabir do shaamon ke liye ek hi card bhejte hain. Kaagaz taiyaar hai, par us par kuch chhapa nahi hai. **`card.jsx` me card ko chaar hisson se banao, aur unme se ek, `Blessing`, `blessing.jsx` me khud likho.** Baaki files fixed hain.

File apne components do me se ek tarike se deti hai, aur import usi se milna chahiye:

- `couple.jsx` me `export default function Couple()`: ek mukhya cheez. Ise bina braces ke import karo: `import Couple from "./couple";`
- `details.jsx` me `export function DateLine()` aur `export function Venue()`: naam se kai cheezein. Inhe braces me, bilkul wahi spelling me import karo: `import { DateLine, Venue } from "./details";`

**`Blessing`** ek element banata hai jiski class `blessing` hai aur text `With the blessings of Dadi and Nani`. Export dono me se kisi bhi tarike se karo.

**`Card`** har hissa ek baar dikhata hai, us `invite` element ke andar jo pehle se hai. Upar se neeche: `Blessing`, `Couple`, `DateLine`, `Venue`. Ek component doosre components use kar sakta hai: jahan wo hissa aana hai wahan `<Couple />` likho.

Buttons `Wedding` aur `Reception` diye hue hain. Wo teeno diye hue hisson ka likha badalte hain, isliye unke texts khud mat likho.

**Example.** Card par upar se ye hai: `With the blessings of Dadi and Nani`, phir naam Meera aur Kabir, phir `Friday, 12 December`, phir `Shanti Garden`. `Reception` ke baad date `Sunday, 14 December` hai aur jagah `Kshipra Hall`.
