**`index.html` me teenon buttons se unka apna kaam karwao.** Abhi `Count the lines` aur `Start again` bhi adhoori poem bhej dete hain. Look aur script tayyar hain; sirf buttons badalne hain.

| Button | Kya karta hai |
|---|---|
| `Count the lines` | lines ki ginti dikhata hai, bhejta kuch nahi |
| `Send my poem` | form bhejta hai |
| `Start again` | dono fields khaali karta hai, bhejta kuch nahi |

Niyam:

- Teenon asli `<button>` hi rahenge, `<form>` ke andar, upar wale shabdon ke saath.
- `Count the lines` ka `id="count"` wahi rahega. Script usi ko sunti hai aur wo lines ginti hai jo khaali nahi hain.
- `Title of the poem` me Enter dabane se bhi poem jaati hai.
- Koi script mat likho. Har button ko bas sahi attribute chahiye.

Buttons ke neeche wali line batati hai ki kya hua.

Example: title me `First rain` aur ek line ki poem likho. `Count the lines` dikhata hai `Lines: 1`, aur dono fields ke shabd bane rehte hain. Phir `Send my poem` dikhata hai `Sent: First rain`.
