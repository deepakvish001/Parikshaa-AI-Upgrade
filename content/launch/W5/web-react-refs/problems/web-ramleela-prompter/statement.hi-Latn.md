**`prompt-box.jsx` likho**: ek prompter box jise director ka desk `ref` se chalata hai. Abhi box jawab nahi deta. Baaki files fixed hain. Class `prompt` aur har line ka ek `li` rakho.

- **Desk ke `ref`** ko sirf in chaar functions ka object milta hai, element nahi: `next()`, `back()`, `toStart()`, `toRole(name)`. Aakhri line par `next` aur pehli par `back` kuch nahi karte. Ek press ke do calls do gine jaate hain.
- **`toRole`** us role ki agli line par jaata hai, abhi wali ke baad, aur end se ghoom kar shuru par. Wo `true` lautata hai, ya `false` agar uski koi line nahi: tab kuch nahi hilta.
- **Abhi wali line** par hi `aria-current="true"` hai. `onLine` ko uska number do, 1 se, shuru me aur har badlaav par. Click se line abhi wali banti hai.
- **Scrolling.** Nayi line box ke andar poori dikhti hai. Pehle se dikh rahi thi to box nahi hilta. Page kabhi scroll nahi hota.
- **Keys.** Box ek Tab stop hai (`tabindex` `0`); wahan `ArrowDown`, `ArrowUp`, `Home` aur `End` sirf line badalte hain. Desk ke buttons focus rakhte hain.
- Doosra `scene` line 1 se shuru hota hai.

**Example.** Shuru me **Skip two** (ye `next` do baar bulata hai) `Line 3 of 14 · Lakshmana` dikhata hai. Phir Kevat ke saath **Go to role** line 4 par jaata hai.
