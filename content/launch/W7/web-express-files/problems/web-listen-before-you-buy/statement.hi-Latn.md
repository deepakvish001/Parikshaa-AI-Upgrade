Book market ka ek stall audio books bechta hai, aur buyer paise dene se pehle sun sakta hai. Jab buyer beech me kood jaata hai, to player sirf kuch bytes maangta hai. Pehla version hamesha shuru se bajata hai. **`listen.js` poora karo:** uska default export `GET /recordings/:id` ka jawab deta hai.

`tapes.js` diya hua aur read-only hai, baaki sab bhi: `sizeOf(id)` aur `read(id, from, to)`, jo bytes tukdon me deta hai, `from` aur `to` dono gine hue.

Kya chahiye, ye header `Range` batata hai. 250 bytes ki recording ke liye:

| `Range` | Jawab |
|---|---|
| nahi hai | `200`, poori |
| `bytes=0-99` | `206`, pehle 100 bytes, `Content-Range: bytes 0-99/250` |
| `bytes=100-` | `206`, byte 100 se aakhir tak |
| `bytes=-50` | `206`, aakhri 50 bytes; kam hon to saare |
| `bytes=240-900` | `206`, aakhir tak: `Content-Range: bytes 240-249/250` |
| `bytes=250-` ya `bytes=-0`: aisa koi byte nahi | `416`, `Content-Range: bytes */250`, `{"error": "Nothing recorded there"}` |
| koi aur form: `bytes=20-10`, do hisse (`bytes=0-1,5-6`), doosri unit, number nahi | `200`, poori, jaise `Range` tha hi nahi |

- Har `200` aur `206` me `Content-Type: audio/mpeg`, `Accept-Ranges: bytes`, aur jitna bheja utne ka `Content-Length` hota hai. `200` me `Content-Range` nahi hota.
- Khaali recording 0 bytes ke saath `200` hai. Uske liye upar ka har form jo ek hissa maangta hai `416` deta hai.
- `HEAD` `Range` ko nahi dekhta: poori recording ke headers, body nahi, aur tape se kuch nahi padha jaata.
- Tape se **sirf wahi bytes padho jo bhejte ho**; `GET /tape-counter` unhe ginta hai.
- Anjaan `id` par `404` aur `{"error": "No such recording"}`.

Server `process.env.PORT` par sunta hai. Aap `express` aur jo Node me pehle se hai, wo import kar sakte ho.
