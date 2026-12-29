**`index.html` me saari 8 pictures ka sahi `alt` likho.** Wo teen tarah ki hain:

- **Sirf sajawat.** Class `border` wali do pictures, aur class `icon` wali teen (paas ke shabd pehle se wahi kehte hain). Screen reader inhe chhod de: `alt=""`.
- **Jaankari sirf yahin hai.** Class `poster` wali picture. Uske `alt` me us par likha sab ho: `Nandpur Mela`, `14 to 16 January`, `School ground` aur `Entry free`.
- **Link ke andar sirf picture hai.** Yahan `alt` hi link ka naam hai, isliye wo bataye ki link kahan jaata hai. `#way` wale link ke liye: `Way to the mela`. `#programme` wale ke liye: `Mela programme`.

Niyam:

- Har `<img>` ka `alt` ho. `alt` na likhna aur use khaali rakhna ek baat nahi.
- Shabd `alt` me likho, `title` ya `aria-label` me nahi.
- Baaki text aur links mat badlo.

Example: tab list ki pehli line seedhe "Open from 10 am to 9 pm" sunai deti hai, usse pehle kuch nahi.
