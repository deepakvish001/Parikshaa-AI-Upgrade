Ek housing society apne chhote server par har flat ke owner ko sign up karne deti hai. Pichhle mahine kisi ne file `owners.json` copy kar li, aur uske saath sabke passwords bhi. **`server.js` ko aise badlo ki password kabhi rakha na jaaye, kabhi dikhaya na jaaye aur kabhi print na ho**, aur login pehle jaisa chalta rahe.

`hash.js` diya hua hai. `await makeHash(password)` password se ek text banata hai jise uska **hash** kehte hain; use koi wapas password nahi bana sakta. `await sameAs(password, hash)` tab `true` deta hai jab hash isi password se bana ho.

| Request | Body | Jawab |
|---|---|---|
| `POST /owners` | `flat`, `name`, `password` | `201` aur owner |
| `POST /login` | `flat`, `password` | `200` aur owner, ya `401` |
| `GET /owners` | | `200` aur owners ki list |

- Har jawab me owner bilkul `{"flat": "B-204", "name": "Farida"}` hai: na password, na hash.
- `owners.json` me har owner ke `flat`, `name` aur `hash` hain, aur kuch nahi. Password usme kahin nahi hai.
- Password log me (jo `console.log` print karta hai) kahin nahi hai.
- Login sirf password se hota hai. Password ki jagah hash bhejne par `401` milta hai.

Khaali field ka error (`400`) aur pehle se sign up kiye flat ka error (`409`) likhe hue hain: unhe rehne do. `addOwner` ko jo doge, `store.js` wahi save karta hai. Server `express` use karta hai aur `process.env.PORT` par sunta hai.
