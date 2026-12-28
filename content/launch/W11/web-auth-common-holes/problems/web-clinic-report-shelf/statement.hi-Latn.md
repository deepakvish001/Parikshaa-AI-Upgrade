Clinic lab reports ko ek shelf par rakhta hai: folder `reports/`, jisme har patient ka ek folder hai. Patients apni chitthiyan bhi wahan rakhte hain. Asha (`p1`) `reports/p1` ka sab kuch padh sakti hai, aur kuch nahi. Par server har naam par bharosa kar leta hai. **`reports.js` theek karo**; baaki files di hui hain.

`GET /reports/file?name=<name>` ek file deta hai. Naam poochne wale patient ke folder se gina jaata hai, aur usme folder bhi ho sakte hain: `scans/x-ray..final.txt`. Kaun pooch raha hai, ye `server.js` pata karke `req.patient` me rakh deta hai.

**Isi patient ki file:** `200`, file ka content, aur do headers:

- `X-Content-Type-Options: nosniff`
- `Content-Disposition`, jisme `attachment` ho, taaki browser file ko save kare, khole nahi.

Asli file ka har naam chalta hai: space wala, Hindi me, `%` wala, ya andar do dot wala.

**Baaki sab:** `404` aur hamesha yahi body:

```json
{"error": "No such report"}
```

Yaani gayab file, folder, naam na hona, naam do baar aana, aisa naam jo kisi file ka ho hi nahi sakta, aur har naam jo patient ke folder se bahar le jaaye.

**Example.** Asha `../staff-notes.txt` maangti hai. Ye file hai, par `reports/` me, `reports/p1` me nahi: `404`. Wo `blood.txt` maangti hai: `200`.

`shelf.js` ka `folderOf(id)` patient ke folder ka poora path deta hai. Aap `express` use kar sakte hain.
