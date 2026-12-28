College marksheet file ke roop me leta hai, par file ko abhi koi dekhta nahi. **`marksheet-form.jsx` me component `MarksheetForm` ko chalao.** Baaki files fixed hain. Label aur ids waise hi rakho. Sample buttons field me file rakhte hain, jaise tumne khud chuni ho.

- **Sahi kism:** `type` `application/pdf` ya `image/jpeg` hai. Naam nahi ginte. **Sahi size:** zyada se zyada 2 MB (`2 * MB`).
- **Achhi file:** `#picked` kehta hai `marksheet.pdf, 240 KB`. `file-size.js` ka `sizeText` use karo.
- **Galat file:** `#problem` kehta hai `Choose a PDF or a JPG file` ya `The file is larger than 2 MB`.
- Nayi file purani ki jagah leti hai, galat ho tab bhi. Galat file rakhi nahi jaati: field khaali hai.
- File na ho to `#picked` kehta hai `No file chosen yet` aur **Remove** button nahi hota.
- **Remove** field ko hi khaali karta hai, taaki wahi file phir chuni ja sake. Focus field par jaata hai.
- **Send the marksheet** page ko kabhi dobara load nahi karta. `#sent` kehta hai `Sent: marksheet.pdf` aur field khaali hai. File na ho to `#problem` kehta hai `Choose your marksheet first`.
- File chunna, Remove aur Send, teeno purana message hatate hain.

**Example.** `letter.txt` dabao: `Choose a PDF or a JPG file`. `marksheet.pdf` dabao: ab line kehti hai `marksheet.pdf, 240 KB`.
