Do counters, ek mixer: pichhle hafte wo do baar jama ho gaya, aur do technicians use dhoondhte rahe. **`desk.js` dobara likho**; baaki files taiyaar hain. `prepare()` har start par chalta hai, jab collection me 1200 closed aur 15 open jobs hote hain.

```json
{"_id": "K-1201", "serial": "SN-1201", "gadget": "Redmi Note 13", "takenOn": <date>, "open": true}
{"_id": "4417", "job": "K-0031", "expiresAt": <date>}
```

Ek document `jobs` ka hai aur ek `codes` ka, yaani pickup codes ka.

| Function | Kaun use karta hai | Kya deta hai |
|---|---|---|
| `openJob(job)` | `POST /jobs` | job, `open: true` ke saath; `null` (`409`) agar is `serial` ka job open hai |
| `closeJob(no)` | `POST /jobs/K-1201/close` | job, ab `open: false`; `null` (`404`) |
| `openJobs()` | `GET /jobs/open` | saare open jobs, sabse purana `takenOn` pehle |
| `giveCode(code, no)` | `POST /codes` | kuch nahi; code 30 minute chalta hai |
| `jobOfCode(code)` | `GET /codes/4417` | job ka number; `null` (`404`) agar code hai hi nahi ya uska time nikal gaya |

- Gadget kai baar wapas aa sakta hai: closed jobs kitne bhi, **open kabhi do nahi**, chahe dono counters ek saath dabayein.
- `openJobs` jitne documents deta hai usse zyada nahi dekhta (`GET /meter` me `looked`).
- Closed jobs saalon tak jama hote hain, isliye `jobs` par `_id_` ke alawa koi index unhe nahi rakhta. `GET /indexes` batata hai ki sabse bade index (`largest`) me kitne jobs hain.
- Time nikle codes ko MongoDB khud hatata hai. Uska sweep lagbhag har minute aata hai, kabhi der se. `GET /sweep?minutes=31` batata hai ki 31 minute baad ke sweep se kaun se codes bachenge (`left`).
