Ek college library ki search desk. Catalogue dheema hai, isliye uske aage ek cache khada hai. Restart ke baad usme kuch bhi rehna zaroori nahi.

Server aur catalogue likhe hue hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `GET /books/:id` | `200`, `id`, `title`, `shelf` | `404` `no_such_book`, `502` `catalogue_down` |
| `PUT /books/:id`, `title`, `shelf` ke saath | `200`, kitaab jaisi ab hai. Nayi `id` se kitaab judti hai | `502` `catalogue_down` |

Aapka code jo lautata ya throw karta hai, usse status server banata hai. Checks `GET /reads` bhi dekhte hain: `total` matlab catalogue kitni baar padha gaya, `most` matlab ek saath zyada se zyada kitni padhai.

## Niyam

1. Jo kitaab cache me hai wo wahin se di jaati hai, bina padhai ke.
2. Cache zyada se zyada `size` kitaabein rakhta hai. Ek aur aaye to wo hatti hai jise sabse lambe samay se kisi ne nahi maanga. Kitaab ka har `GET` maangna gina jaata hai, tab bhi jab jawab cache de.
3. Catalogue se aane ke baad kitaab `ms` millisecond rehti hai. Theek `ms` purani hote hi wo khatam hai. Maange jaane se uska samay lamba nahi hota.
4. Khatam kitaab koi jagah nahi leti: kisi aur ke hatne se pehle wo hatti hai.
5. Bahut log ek hi pal me ek aisi kitaab maangein jo cache me nahi, to wo ek hi padhai hai, aur sabko uska jawab milta hai. Alag kitaabon ki padhai ek doosre ka intezaar nahi karti.
6. Sirf kitaab rakhi jaati hai. Fail hui padhai nahi, aur "aisi kitaab nahi" bhi nahi: agla `GET` catalogue se phir poochhta hai.
7. `PUT` ka jawab ja chuka ho to uske baad maangne wale kisi ko purani kitaab nahi milti, tab bhi jab koi purani padhai chal rahi thi. Badli hui kitaab apne agle `GET` par phir padhi jaati hai.
8. Jo cache me hai wo catalogue band hone par bhi milta hai.

## Aapko kya mila hai

| Naam | Kya hai |
|---|---|
| `{{size}}`, `{{ms}}` | Kitni kitaabein, aur kitni der. Har library me alag |
| `{{now}}` | Samay, milliseconds me. Ye ghadi ruki rehti hai jab tak checks use `POST /clock` se aage na badhayein |
| `{{read}}` | Kitaab jaisi padhai shuru hote waqt hai, ya `{{nothing}}`. Dheema. Catalogue band ho to throw karta hai |
| `{{write}}` | Catalogue me kitaab badalta hai, aur use lautata hai. Catalogue band ho to throw karta hai |
