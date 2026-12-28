Nandpur gaon ne apne mele ka rangeen page banaya. Asha ke dada ji use screen reader se sunte hain. Unhe "border.svg, icon of a clock, map.svg" sunai deta hai, par tareekh kabhi nahi. **`index.html` me saari 8 pictures ka sahi `alt` likho.** Pictures teen tarah ki hain:

- **Sirf sajawat.** Class `border` wali do pictures, aur class `icon` wali teen (unke paas ke shabd pehle se wahi baat kehte hain). Inhe chupchaap chhod dena chahiye: `alt=""`.
- **Jaankari sirf yahin hai.** Class `poster` wali picture. Uske `alt` me wo sab ho jo us par likha hai: `Nandpur Mela`, `14 to 16 January`, `School ground` aur `Entry free`.
- **Link ke andar bas picture hai.** Yahan wahi link ka naam ban jaata hai, isliye wo bataye ki link kahan jaata hai. `#way` wale link ke liye: `Way to the mela`. `#programme` wale link ke liye: `Mela programme`.

Niyam:

- Har `<img>` ka `alt` ho. `alt` na likhna aur khaali `alt` likhna ek baat nahi hai.
- Shabd `alt` me likho, `title` ya `aria-label` me nahi.
- Baaki text aur links mat badlo.

Example: tab list ki pehli line seedhe "Open from 10 am to 9 pm" sunai deti hai, usse pehle kuch nahi.
