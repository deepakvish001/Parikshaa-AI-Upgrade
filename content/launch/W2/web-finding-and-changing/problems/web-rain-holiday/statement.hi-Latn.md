Raat bhar baarish hui hai aur Hilltop School ki sadak paani me hai. Head teacher `Declare a rain holiday` dabate hain, page par aasmaan grey ho jaata hai, par har class ab bhi `On time` kehti hai. **`script.js` me function `declareHoliday()` likho** taaki poori table sach bataye.

Din ki har class table ki ek row hai. Har row me class `status` wala ek element hai, aur usme `On time` likha hai.

Jab `declareHoliday()` bulaya jaaye:

- class `status` wale **har** element me `Holiday` likha ho,
- line `#off` bataye ki aisi kitni classes thi, jaise `Classes off: 6`.

Time aur classes ke naam waise hi rehte hain.

Classes hamesha 6 nahi hoti. Jab koi doosra din chunta hai, `page.js` table se purani rows nikaalta hai, nayi daalta hai aur `#off` khaali karta hai. Tumhara function unhi rows ke liye sahi hona chahiye jo bulaye jaate waqt wahan hain:

- jis din ek class ho: `Classes off: 1`,
- jis din koi class na ho: `Classes off: 0`, aur koi error nahi.

`page.js` tumhara function tab bulata hai jab koi `Declare a rain holiday` dabata hai.

**Example.** `Monday` ko 6 classes hain. Dabane ke baad sabhi 6 me `Holiday` hota hai, aur `#off` me `Classes off: 6`.
