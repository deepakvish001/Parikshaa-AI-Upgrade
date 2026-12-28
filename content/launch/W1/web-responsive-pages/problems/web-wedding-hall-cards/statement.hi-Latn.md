Shubh Aangan shaadi ke halls main part aur side part me dikhata hai, dono me ek hi card. Laptop par side part sirf `300px` chauda hai. Tablet par wo main part ke neeche aata hai, page jitna chauda. **`style.css` me har card ko uski apni jagah ke hisaab se dhaalo.** HTML aur `page.css` pakke hain.

Har card `.hall` ek box `.place` me hai. Faisla uske `.place` ki width karti hai, screen ki width nahi:

| `.place` ki width | Card |
|---|---|
| 420 px se kam | khada: picture upar, text neeche (ye diya hua hai) |
| 420 px ya zyada | leta: picture left me, text right me |

Lete hue card me:

- Picture `.hall-photo` `180px` chaudi hai aur poore card jitni oonchi.
- Text `.hall-text` card ke top se shuru hota hai aur baaki poori width bharta hai.
- Naam `.hall-name` `20px` ki jagah `24px` ka hai.

Ek part ke cards hamesha ek ke neeche ek rehte hain, beech me `16px`.

Laptop par "Equal parts" wala tick box dono parts ko barabar chauda kar deta hai. Tab sirf jagah badalti hai, screen nahi, aur cards ko uske saath badalna hai.

Example: `1280px` ki screen par main part ke dono cards lete hain aur side part ke dono khade. "Equal parts" tick karo, aur chaaron let jaate hain.
