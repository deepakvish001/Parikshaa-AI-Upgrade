Kaveri Cricket Ground par din ke match me alag gate khulte hain, raat ke match me alag. Ye do naksha batate hain, jo seedhe HTML me `<svg>` se bane hain. Screen reader wale visitor ko dono par sirf "Map" sunta hai, phir "Arrow icon", aur ek link jiska koi naam nahi. **`index.html` me drawings ko sahi naam do, aur jo sirf sajawat hain unhe chup karao.**

- Dono naksha (class `map`) par `role="img"` ho, aur har ek ka apna naam:
  - pehla naksha: `Day match: Gates A and C are open`
  - doosra naksha: `Night match: Gates B and D are open`
- Naam `aria-label` se do, ya aise `<title>` se jiski `id` `aria-labelledby` me likhi ho. Akela `<title>` yahan kaafi nahi hai.
- Har arrow (class `arrow`) ke paas ke shabd sab kuch keh dete hain. Use page par rehne do, par `<svg>` par `aria-hidden="true"` lagao.
- Laal link (class `call`) me sirf phone ki drawing hai. Is link ka naam `Call the ticket office` hona chahiye.
- Koi `id` page par do baar na ho.
- Drawings, dikhne wale shabd aur links mat badlo.

Example: ab visitor ko sunta hai "Night match: Gates B and D are open, image", phir "Way from the station, link", aur beech me koi "Arrow icon" nahi.
