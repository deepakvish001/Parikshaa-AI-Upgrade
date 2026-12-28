NSS camp me har subah koi naam pukarta hai aur jo aaya hai uspar tick lagata hai. Rows par tick lagta hai, par upar ki line `0 of 8 present` par hi ruki hai, aur dono buttons kuch nahi karte. **`sheet.jsx` aur `volunteer-row.jsx` badlo** taaki poori sheet chale. Baaki files fixed hain. Texts, labels, classes aur id `present` waise hi rakho.

- **Tick.** Tab row apne `.status` me `Present` kehti hai. Tick na ho to `Absent`. Doosri baar dabane par tick hat jaata hai.
- **Line `#present`** hamesha ticks se milti hai: `0 of 8 present`, `3 of 8 present`. Jab sab aa gaye hon to wo kehti hai `All 8 present`.
- **Mark all present** har row par tick lagata hai. Jinpar pehle se tick tha unpar rehta hai, aur do baar dabane se aur kuch nahi badalta.
- **Clear** saare ticks hata deta hai.
- Dono buttons ke baad bhi ek-ek row par pehle jaise tick lagta aur hat-ta hai.

**Example.** Bilal Khan, Esha Dutta aur Gauri Patil par tick lagao: `3 of 8 present`. Esha ka tick hatao: `2 of 8 present`. Mark all present dabao: `All 8 present`.
