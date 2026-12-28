Ek tiffin service ne apna page naya likha, par browsers me ab bhi pichhle saal ke page ka save pada hai, aur kabhi sirf aadha text. **`open.ts` me `openPage` poora karo** taaki page hamesha khule. Baaki files fixed hain; `plan.ts` me dono shapes aur form `planForm` hain.

| `localStorage` me `tiffin-plan` | Kya dikhta hai | `#said` |
|---|---|---|
| kuch nahi | `usual` | `New plan.` |
| poora `Plan` | wahi plan | `Your plan is back.` |
| poora `LastYearsPlan` | wahi plan, naya banaya hua | `Last year's plan was brought over.` |
| kuch aur | `usual` | `The saved plan could not be read. This is the usual one.` |

- **Poora** matlab har field apne type ka hai, `tiffins` aur `perDay` `0` se `6` tak ke poore numbers hain, aur `Plan` me sirf `week` ke din hain.
- **Naya banaya hua:** din `week` ke kram me, anjaan naam chhoot jaate hain, gayab note khaali note hai. Ise turant save karo.
- **Kuch aur:** pehle raw text ko bina badle `tiffin-plan-broken` me rakho. Phir `usual` ko plan ki tarah save karo.
- Form ka har badlaav turant save hota hai.

`JSON.parse` `any` deta hai: value ko `unknown` rakho. `any`, `as`, `@ts-` comment aur value ke baad `!` mat likho.

**Example.** **Open last year's save** Mon, Wed aur Fri dikhata hai, `Tiffins a week: 6` ke saath. Phir **Open again** `Your plan is back.` kehta hai.
