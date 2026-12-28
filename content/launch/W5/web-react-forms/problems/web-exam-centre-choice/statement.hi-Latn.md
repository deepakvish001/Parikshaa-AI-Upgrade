Students chunte hain ki exam kahan denge. Teeno lists ek doosre se judi hain, par page ko abhi ye pata nahi. **`centre-form.jsx` me component `CentreForm` ko chalao.** Centres `centres.js` me hain. Baaki files fixed hain. Labels, ids aur har list ka pehla option waise hi rakho.

- **City** me teeno shehar hain. **Centre** me us shehar ke centres, **Shift** me us centre ki shifts, sab `centres.js` ke order me.
- Shehar chunne tak Centre disabled hai. Centre chunne tak Shift disabled hai.
- **Doosra shehar** Centre aur Shift ko khaali karta hai.
- **Doosra centre** shift ko rehne deta hai agar naye centre me bhi wo hai. Nahi to Shift khaali ho jaati hai.
- Jo khaali hua wo tab tak khaali rehta hai jab tak student phir se na chune. Khaali list apna pehla option dikhati hai.
- Lucknow aur Kanpur dono me ek `Model Inter College` hai. Ye do alag centres hain, shifts bhi alag.

Line `#choice` wo pehli cheez maangti hai jo baaki hai: `Choose a city`, `Choose a centre` ya `Choose a shift`. Teeno hon to wo kehti hai `Lucknow, Model Inter College, Evening shift`.

**Example.** Lucknow, Model Inter College, Evening chuno. Ab Gomti Girls School chuno. Wahan Evening nahi hai, isliye Shift khaali hai aur line kehti hai `Choose a shift`.
