Ek college library ki site ke login. Device par login karne se ek token milta hai, jise device har request ke saath bhejta hai. Ek login ek **session** hai.

Bug `{{main}}` me hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Log kya kehte hain

1. "Maine library ki desk par log out kiya. Agle aadmi ne Back dabaya aur mere account me tha."
2. "Phone kho gaya, to maine Log out everywhere dabaya. Jiske paas phone hai wo ab bhi mera page padh leta hai."
3. "Desk poori dopahar khuli rahi, kyunki main apne phone par lagi thi." Aur: "Hall ki screen har minute refresh hoti hai. Wo Monday se logged in hai."
4. "Kisi ko mera password pata tha, to maine badal diya. Wo ab bhi andar hai."
5. "Mazaak me padosi ka email daala. Ab mujhe pata hai ki wo yahan member hai."

## Ise kya karna hai

Star wali request ko header `authorization: Bearer <token>` chahiye. Zinda session ka token na ho to wo `401` aur `log_in_first` deti hain.

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /login`, `email`, `password`, `device` ke saath | `200`, `token` | `401` `wrong_login` |
| `POST /forgot`, `email` ke saath | `202`, `{}` | |
| `GET /me` * | `200`, `name`, `device` | |
| `GET /devices` * | `200`, `devices`: jin par is member ka zinda session hai, sabse purana login pehle | |
| `POST /logout` * | `200`, `{}` | |
| `POST /logout-everywhere` * | `200`, `ended`: kitne session khatam hue | |
| `POST /password` *, `old`, `new` ke saath | `200`, `ended` | `403` `wrong_password` |

## Niyam

1. Session tab khatam hota hai jab uski apni aakhri request ko 30 minute ho jaayein. Doosre device nahi gine jaate.
2. Login ke 4 ghante baad bhi session khatam hota hai, chahe kitna bhi busy ho. Dono seema me theek utna samay hote hi wo khatam hai.
3. Jo session khatam ho gaya wo khatam hi rehta hai.
4. Log out sirf isi session ko khatam karta hai. Log out everywhere is member ke saare session, ye wala bhi.
5. Naya password is member ke baaki saare session khatam karta hai. Jisne badla wo chalta rehta hai. `old` galat ho to kuch nahi badalta.
6. Anjaan aadmi pata nahi laga sakta ki kaun member hai. Galat password aur anjaan email ko `/login` se ek hi jawab milta hai, aur `/forgot` hamesha ek hi jawab deta hai. Mail sirf member ko jaata hai.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{check}}` | Kya ye is member ka password hai? Anjaan email ke liye: nahi |
| `{{set}}` | Naya password rakhta hai |
| `{{mail}}` | Mail bhejta hai |
| `{{now}}` | Samay, millisecond me. Ye ghadi ruki rehti hai jab tak koi request use aage na badhaye |
