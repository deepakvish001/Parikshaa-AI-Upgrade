Zyada log trek ke sirf din padhte hain, phir bhi bade map ka code page ke saath sabko milta hai. **`trek-page.tsx` badlo** taaki map tabhi aaye jab koi use chahe. Baaki files fixed hain. Label `My notes`, class `drawer` aur button ke texts waise hi rakho.

`map-file.ts` ka `fetchMap()` file `trail-map.tsx` ko promise ki tarah laata hai; map uska default export hai. Us file ko kisi aur tareeke se import mat karo.

- **Pehle press se pehle** kuch fetch nahi hota: press yaani **Open the map**.
- **Jab map raaste me ho**, `drawer` ke andar `role="status"` wala element `Unrolling the map…` kehta hai. Baaki sab waise hi rehta hai, aur log likhte reh sakte hain.
- **Map aa jaye to** notes me likhne se na wo chhupta hai, na uska chuna hua camp badalta hai.
- **Close the map** drawer ko hata deta hai. Phir se kholo to map turant dikhta hai, camp koi bhi chuna ho. Wo ek hi baar fetch hota hai, chahe drawer tab band hua ho jab map raaste me tha.

Practice line fetches ginti hai, aur **Hold the map** file ko rok kar rakhta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Page khulta hai: `Map fetched: 0`. Map kholo, Lake Camp chuno, notes me `rope` likho: Lake Camp ab bhi chuna hua hai, aur line kehti hai `Map fetched: 1`.
