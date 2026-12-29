**`index.html` me `<svg>` drawings ko sahi naam do, aur jo sirf sajawat hain unhe chup karao.**

- Dono maps (class `map`) par `role="img"` aur apna naam ho:
  - pehla map: `Day match: Gates A and C are open`
  - doosra map: `Night match: Gates B and D are open`
- Naam `aria-label` se do, ya aise `<title>` se jiski `id` `aria-labelledby` me likhi ho. Akela `<title>` yahan kaafi nahi.
- Har arrow (class `arrow`) ke paas ke shabd sab keh dete hain. Use page par rehne do, par `<svg>` par `aria-hidden="true"` lagao.
- Laal link (class `call`) me sirf phone ki drawing hai. Link ka naam `Call the ticket office` hona chahiye.
- Koi `id` page par do baar na ho.
- Drawings, dikhne wale shabd aur links mat badlo.

Example: ab screen reader bolta hai "Night match: Gates B and D are open, image", phir "Way from the station, link", aur beech me koi "Arrow icon" nahi.
