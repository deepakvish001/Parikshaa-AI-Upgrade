Report taiyar hone par lab hamare server ko sign kiya message bhejti hai, aur server file le aata hai. Do galtiyan hain. Saanjha secret code me likha hai, aur wo kisi anjaan tak pahunch gaya. Aur server **kisi bhi** address se file le aata hai, hamari building ki dawa ki almari se bhi. **`signature.js` aur `report-file.js` theek karo.**

```json
{"id": "m-1", "patient": "Asha", "url": "https://files.lab.example/r/blood.txt"}
```

**`isFromLab(rawBody, signature)`** `true` ya `false` deta hai; `false` par `401`.

- Signature body ka HMAC-SHA256 hai, hex me, body **bilkul jaisi aayi**.
- Secrets `process.env.LAB_SECRETS` me hain, beech me comma. Har ek chalta hai, aur koi nahi. Aas-paas ke space aur khaali jagah nahi gine jaate.
- Koi secret na code me, na log me.

**`fetchReport(address)`** text deta hai, ya `errors.js` ka error throw karta hai:

| Case | Error | Jawab |
|---|---|---|
| `https` nahi, host `process.env.LAB_HOSTS` me nahi (wahan bhi comma), address me naam ya password, doosra port, address hi nahi | `BadAddress` | `422` |
| `get` fail ho, ya na `200` de na `location` wala redirect | `LabFault` | `502` |

`network.js` ka `get(url)` redirect ke peeche nahi jaata. Tum zyada se zyada 3 ke peeche jao; chautha `LabFault` hai. `location` chhota ho sakta hai, jaise `/r/blood.txt`. Address ke niyam **har** kadam par lagte hain, aur bura address kabhi poocha nahi jaata.

`/bench/...` sirf is exercise ke liye hai: sign karta hai, aur dikhata hai ki kya poocha aur rakha gaya.
