**`index.html` me dono hisson ko do alag sawaal banao, taaki har sawaal apna jawab sambhale.** Abhi `Big drum` chunne par chuna hua din hat jaata hai, aur doosre `Any` par click karo to pehla lag jaata hai. `style.css` aur `washer.svg` tayyar hain.

| Sawaal | Choice | `value` |
|---|---|---|
| `Day` | `Any` | `any` |
| `Day` | `Saturday` | `sat` |
| `Day` | `Sunday` | `sun` |
| `Machine` | `Any` | `any` |
| `Machine` | `Small drum` | `small` |
| `Machine` | `Big drum` | `big` |

Niyam:

- Har sawaal ka apna `<fieldset>` hai, aur uske `<legend>` me `Day` ya `Machine` likha hai.
- Pehle ke radio buttons par `name="day"`, doosre ke par `name="machine"`. Har ek par table wala `value` hai, aur order wahi rehta hai.
- Har choice ka label bana rehta hai. Label par click karne se usi ka radio button lagta hai, dono `Any` wale bhi.
- Koi `id` page par do baar nahi hai.
- Page khulte waqt kuch chuna hua nahi hai.

Example: `Saturday` par click karo, phir `Big drum` par. Dono chune rehte hain, aur form `day=sat` aur `machine=big` bhejta hai. Ab `Sunday` par click karo: sirf din badalta hai.
