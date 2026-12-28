Sunanda Jagtap Pandharpur ke ek temple ke dining hall me groups ko bulati hain. Wo batati hain:

> "Pichle Thursday se baari gadbad hai. Sunday ko Kale family ka token 1 tha, aur screen par sabse pehle 22 walkers aaye, token 3, phir Deshmukh, token 5! Log kehte hain main apno ko aage karti hoon. Subah list sahi hoti hai, phir badal jaati hai, aur maine kuch dabaya nahi. Restart ke baad aadhe ghante sahi rehti hai."

`last-week.txt` me Prakash ka Thursday wala poora badlaav hai. Usme groups ki limit chahiye.

## App kaise chalni chahiye

- Har sitting me token 1, 2, 3… chalte hain. `GET /api/sittings/:id/queue` me `waiting` aur `called` aate hain, dono token ki baari me.
- `POST /api/sittings/:id/call`, `{"seats": 10}` ke saath, agle groups ko bulata hai jab tak wo fit hon. Jo pehla fit na ho, wahin ruk jaata hai.
- `GET /api/sittings/:id/sheet` cook ke liye hai: kya banana hai, aur saare `groups`, sabse bada pehle; barabar wale token se.
- `POST /api/sittings/:id/bookings`, `{"name", "people"}` ke saath, token deta hai: `201`; `groupLimit` (25) se upar `422`, plates kam hon to `409`, galat form par `400`.
- `GET /api/sittings` sittings ki list hai.

`.json`, `.txt` aur `.css` files fixed hain. Server `process.env.PORT` par sunta hai.

**Wajah dhundho aur use theek karo; baaki har jawab waisa hi rehna chahiye.**
