Hamara Ratnagiri office Monday ko khulta hai. Uska server Meera ke laptop par chalta hai, bas itna hi. **Aapke paas 30 minute hain: `server.js` ko taiyar karo.** `/ready` ko chhod kar uske routes sahi jawab dete hain. Aap `express` use kar sakte hain.

**Settings.** Kuch bhi kholne se pehle jaancho.

| Setting | Sahi kab | Na di ho to |
|---|---|---|
| `PORT` | 1 se 65535 tak ka poora number | galat |
| `STORE_URL` | `store://` se shuru | galat |
| `STOP_LIMIT_MS` | 100 se 10000 tak ka poora number | `2000` |

Number me sirf digits. Khaali, ya sirf spaces, matlab di nahi. Koi galat ho to log me ek line: level `fatal`, message `wrong settings`, aur `names` ki list me saari galat settings ke naam. Phir exit code 1.

**Ready.** Server shuru se sunta hai. Store baad me aa sakta hai, aur phir ja bhi sakta hai. Store abhi jawab de to `GET /ready` `200` `{"ready": true}` deta hai, warna `503` `{"ready": false}`.

**Log.** Standard output ki har line ek JSON object hai, jisme `level`, `time` (jaise `toISOString` likhta hai) aur `message` hain. Har request ki, jawab ke baad, ek line: level `info`, message `request`, aur `method`, `path`, `status`. `?` ke baad customer ka phone number hai, aur `STORE_URL` me password. Server ye dono kabhi nahi likhta.

**Rukna.** `SIGTERM` par naye caller ko andar mat lo, shuru ho chuki requests poori karo, store band karo, phir exit code 0. `STOP_LIMIT_MS` ke baad bhi poora na ho to exit code 1.

**Error jo kisi ne nahi pakda.** `radio.js` purana hai. Request ka jawab jaane ke bahut baad bhi wo fail ho sakta hai, jahan koi route use pakad nahi sakta. Tab log me ek line: level `fatal`, message `uncaught`, aur error ka message `error` me. Phir upar jaise hi ruko, par exit code 1.

`node opening.js monday` `days.js` ka ek din chala kar batata hai ki kaisa raha.
