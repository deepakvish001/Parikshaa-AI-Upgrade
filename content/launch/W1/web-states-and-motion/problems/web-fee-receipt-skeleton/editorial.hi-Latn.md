## Idea

Khaali line ki koi oonchai nahi hoti. Text aate hi wo badhti hai, aur neeche ka sab kuch khisak jaata hai, theek tab jab koi button dabane wala ho. Isliye intezaar wala page pehle se poore page jitna hona chahiye. Grey lines usi jagah ko bharti hain, aur `aria-busy` in sabka ek hi switch hai.

## Kadam-kadam

**1. Sab kuch haalat se baandho.** Har selector intezaar karti receipt se shuru hota hai. Script `"false"` likhte hi koi rule fit nahi hota, aur kuch wapas nahi lena padta.

```css
#receipt[aria-busy="true"] .value {
  min-height: 24px;
  color: transparent;
  background-color: rgb(221, 228, 217);
}
```

**2. Sahi oonchai.** Line heights `base.css` me hain: ek line `24px`, `#address` me aisi do, `#total` me `40px`. In dono ko apna rule milta hai.

**3. Patti.** `::after` `inset: 0` se line ke upar bichhta hai. `translateX(-100%)` yaani apni chaudai jitna left, `translateX(100%)` utna hi right. Iske liye line par `position: relative` chahiye, aur patti kaatne ke liye `overflow: hidden`.

**4. Purana text.** Doosri baar maangne par pichhli receipt abhi page me hai. `color: transparent` use chhupata hai aur grey ko rehne deta hai; `visibility: hidden` dono ko le jaata.

## Aam galtiyan

- **Sirf `[aria-busy="true"] .value`.** Iska wazan `base.css` ke `#total` se kam hai, isliye purana total grey par green dikhta rehta hai. Aage `#receipt` lagao to tumhara rule jeetta hai.
- **Sabki ek oonchai.** Address aur total chhote pad jaate hain, aur page phir bhi uchhalta hai.
- **Patti seedhe `.value` par.** Wo poori receipt ke upar bhi chalti rehti hai.

Asli site par, kam motion maangne walon ke liye patti rok bhi do.

## Poora solution

[[code-tabs]]
