Railway pass ka page `Tabs` do baar use karta hai: help ke liye aur form ke steps ke liye. Abhi wo sirf ek drawing hai. **`tabs.tsx` me `Tabs` likho.** Baaki files fixed hain; props `tab-types.ts` me hain.

**Kaunsa tab khula hai**

- `defaultValue` ke saath (help), `Tabs` khule tab ko khud yaad rakhta hai aur wahin se shuru karta hai.
- `value` ke saath (form), khula tab hamesha wahi hai jo `value` me hai, tab bhi jab page use badle. Click ya key sirf maangti hai, aur page mana kar sakta hai.
- Dono `onChange` ko us tab ki key ke saath bulate hain jo user maangta hai.

**Page kya batata hai**

- Row ek `tablist` hai jiska naam `label` se aata hai. Usme `tab` role wale buttons hain. Har panel ek `tabpanel` hai, jiska naam uske tab se aata hai.
- Khule tab par `aria-selected="true"` aur `tabindex="0"`, baaki par `"false"` aur `"-1"`.
- Saare panels page me rehte hain, band wale `hidden`, isliye likha hua text bacha rehta hai.
- Dono rows me keys same hain, par har id alag hai.

**Tab par keys**

| Key | Kya maangti hai |
|---|---|
| `ArrowRight`, `ArrowLeft` | agla tab, pichla tab, gol ghoom kar |
| `Home`, `End` | pehla, aakhri |

**Focus.** Tab par click ya inme se kisi key ke baad focus us tab par hai jo tab khula hai, mana hone ke baad bhi. Jab page khud `value` badalta hai, focus wahin rehta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Naam khaali hai. `1. Student` par `End` maangta hai `3. Dates`: `#why` kehta hai `Write your name in step 1 first.`, aur step 1 khula rehta hai. `Next step` se `2. Route` khulta hai.
