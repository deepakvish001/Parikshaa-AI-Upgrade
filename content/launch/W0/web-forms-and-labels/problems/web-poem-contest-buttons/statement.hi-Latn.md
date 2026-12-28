Asha ki kavita abhi aadhi hui hai. Kitni lambi hui, ye dekhne ke liye wo `Count the lines` dabati hai, aur page adhoori kavita judges ko bhej deta hai. `Start again` bhi yahi karta hai. **`index.html` me teenon buttons se unka apna-apna kaam karwao.** Look aur script taiyaar hain; tumhe sirf buttons badalne hain.

| Button | Kya karta hai |
|---|---|
| `Count the lines` | lines ki ginti dikhata hai, bhejta kuch nahi |
| `Send my poem` | form bhejta hai |
| `Start again` | dono fields khaali karta hai, bhejta kuch nahi |

Niyam:

- Teenon asli `<button>` hi rahenge, `<form>` ke andar, upar likhe shabdon ke saath.
- `Count the lines` ka `id="count"` waisa hi rahega. Script usi button ko sunti hai aur wo lines ginti hai jo khaali nahi hain.
- `Title of the poem` me Enter dabane se bhi kavita jaati hai.
- Koi script mat likho. Har button ko bas sahi attribute chahiye.

Buttons ke neeche wali line batati hai ki kya hua.

Example: title me `First rain` likho aur ek line ki kavita. `Count the lines` dikhata hai `Lines: 1`, aur dono fields ke shabd bane rehte hain. Phir `Send my poem` dikhata hai `Sent: First rain`.
