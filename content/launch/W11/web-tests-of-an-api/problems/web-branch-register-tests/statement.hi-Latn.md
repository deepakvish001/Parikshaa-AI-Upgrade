Nagpur ka courier office apni branches ka register files me rakhta hai, taaki raat me kuch kho na jaaye. `register.js` aur `app.js` sahi hain. Tests nahi: unhe **do baar** chalao to wo red ho jaate hain, aur `data` me rakha office ka apna register badal chuka hota hai. **`register-test.js` dobara likho.**

`await openRegister(folder)` us folder ka register kholta hai; khaali folder matlab bina branches ka register. `createApp(register)` Express app deta hai, jise tumhara test start karta hai.

| Request | Status | Jawab |
|---|---|---|
| `POST /branches`, `{"code": "NGP-7", "town": "Wardha"}` ke saath | 201 | JSON: branch, `code` aur `town` ke saath |
| wahi, par code pehle se liya hua | 409 | Purani branch waisi hi rehti hai |
| `GET /branches` | 200 | JSON: saari branches ki list, **`code` ke order me** |
| `DELETE /branches/:code` | 204 | Aisi branch na ho to 404 |

Jo joda ya delete kiya gaya, wo tab bhi waisa hi rehta hai jab baad me start hua app usi folder par register **dobara kholta** hai.

**Tumhare tests ke rules**

- Har test apne khaali folder se shuru hota hai aur use kisi doosre test ki zaroorat nahi. Run ke baad koi folder nahi bachta.
- Koi test `data` nahi kholta.
- Dono files ki har sahi copy par wo green hain, aur ek bug wali har copy par red.

**Waada nahi:** folder ke andar files ke naam, aur ye ki branch me aur fields nahi honge.

Sirf `express` installed hai. Example: `NGP-8` aur phir `NGP-3` jodne par list `NGP-3` se shuru hoti hai.
