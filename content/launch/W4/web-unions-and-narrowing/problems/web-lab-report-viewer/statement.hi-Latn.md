Sehat Lab ka page `loading`, `error` aur `report` ko alag variables me rakhta hai, aur ye ek doosre ki baat kaat dete hain: `Blood sugar` chuno, phir `Kidney`, aur naye error ke neeche purani report khadi rehti hai. **`viewer.ts` ko ek hi variable par dobara banao, jiska type aisa ghaalmel rakh hi na sake.** Baaki files fixed hain; `parts.ts` ka `reportCard` report banata hai.

| Abhi | Status line | Panel |
|---|---|---|
| kuch nahi chuna | `Choose a test.` | khaali |
| ruka hua | `Loading Kidney…` | khaali |
| fail hua | `Kidney did not open.` | button `Try again` |
| khuli | `Kidney is open.` | sirf report |

- Chune hue test ke button par `aria-current="true"` hai, baaki par ye attribute nahi hota.
- `Try again` wahi test phir maangta hai aur focus ko list me us test ke button par rakhta hai. Aur kuch bhi focus ko nahi hilata.
- Doosra test chunne ke baad aane wala jawab ya failure kuch nahi badalta.
- Bina values wali report bhi khuli hui hai.
- `ArrowDown` aur `ArrowUp` ab bhi list me chalte hain aur siron par ruk jaate hain.

**Types sahi baithne chahiye.** Koi type error bachna nahi chahiye. `viewer.ts` me `any`, `as`, `@ts-` comment, value ke baad `!`, aur `loading` ya `error` naam ke variables mat likho.

**Example.** `Thyroid` chuno, phir turant `Blood sugar`: `Blood sugar is open.` hi rehta hai, tab bhi jab dheemi Thyroid report aa jaati hai. **Bring the answers** dheeme jawab turant le aata hai.
