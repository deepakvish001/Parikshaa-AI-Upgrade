Ek college ka file locker. Disk har content ko ek baar rakhti hai.

Server aur disk likhe hue hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `PUT /files/:student/:name`, text body me | Naye naam par `201`, pehle se maujood par `200`: `name`, `size` | `413` `over_quota` |
| `GET /files/:student/:name` | `200`, text jaisa upload hua tha | `404` `no_such_file` |
| `DELETE /files/:student/:name` | `200` | `404` `no_such_file` |
| `GET /students/:student` | `200`, `student`, `used`, `quota`, `files`: har ek me `name`, `size` | |

Checks `GET /disk` bhi dekhte hain: `contents` matlab disk par kitne content hain, `bytes` unka kul size, `writes` matlab usne kitni baar likha.

## Niyam

1. Do file tab ek hi content hain jab har byte barabar ho. Disk har content ek baar rakhti hai, koi bhi upload kare, naam kuch bhi ho. Jo content hai wo dobara nahi likha jaata.
2. Naam ek student ka hota hai. Do student ke paas alag text wali `notes.txt` ho sakti hai.
3. Naam delete ho to usi content wale baaki naam apna rakhte hain. Content ka aakhri naam jaaye to jawab jaane se pehle disk se wo saaf ho jaata hai.
4. Maujood naam par `PUT` uska text badal deta hai. Purana content ye naam aise khota hai jaise wo delete hua ho. Wahi text ho to kuch nahi badalta, aur jawab `200` hai.
5. `size` byte me hai, akshar me nahi. `used` student ke saare naamon ke `size` ka jod hai, tab bhi jab content doosron ke saath, ya doosre naam ke saath, saanjha ho.
6. Upload ke baad `used` `quota` ke barabar ho sakta hai, usse zyada nahi. Jo upload upar jaata wo mana hota hai, aur sab pehle jaisa rehta hai. Naam badla jaaye to sirf uska naya size ginta hai.
7. `files` `name` ke kram me hai. Jiske paas kuch nahi uska `used` 0 hai aur list khaali.
8. Ye sab tab bhi sahi rahe jab bahut si request ek hi pal me aayein. Upload ka jawab ja chuka ho to wo padha jaa sakta hai. Naam badla jaa raha ho tab `GET` purana text deta hai ya naya.

## Aapko kya mila hai

| Naam | Kya karta hai |
|---|---|
| `{{write}}` | Bytes ko aapki chuni hui key par rakhta hai. Dheema |
| `{{remove}}` | Ek key saaf karta hai. Aur bhi dheema: cheez ant me hi jaati hai |
| `{{read}}` | Bytes, turant, ya `{{nothing}}` |
| `{{quota}}` | Ek student ke paas kitne byte ho sakte hain |

Jab tak disk kaam karti hai, doosri requests chalti rehti hain. Restart ke baad kuch bhi rehna zaroori nahi.
