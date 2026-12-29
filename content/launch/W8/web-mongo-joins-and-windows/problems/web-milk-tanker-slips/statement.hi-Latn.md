**`reports.js` me `slipPage(envelopes, { tanker, page, size })` poora karo**, jo milk tanker ki slips ka ek page deta hai. Slip ek envelope me aati hai, `envelopes` collection ka ek document:

```json
{
  "_id": "E-1", "receivedAt": "2026-12-01 08:10",
  "slip": {
    "no": 41, "tanker": "MH09-21",
    "cans": [
      { "centre": "Kagal", "litres": 40, "sour": false, "rate": 4400 },
      { "centre": "Murgud", "litres": 30, "sour": true, "rate": 4400 },
      { "centre": "Bidri", "litres": 20.5, "sour": false, "rate": 4400 }
    ]
  }
}
```

`rate` paise per litre me hai; `cans` `[]` bhi ho sakta hai; ek slip number ek hi baar hota hai. Use collection milta hai aur wo ek object lautata hai; database ko jitni baar chaho bulao. `server.js` tay hai: wo `page` (1 se) aur `size` jaanchta hai, unhe numbers banakar deta hai aur tumhara object bhej deta hai.

**`GET /tankers/MH09-21/slips?page=1&size=1`** ka jawab `200` hai:

```json
{
  "total": 3,
  "slips": [
    {
      "no": 41, "tanker": "MH09-21",
      "cans": [
        { "centre": "Kagal", "litres": 40, "paise": 176000 },
        { "centre": "Bidri", "litres": 20.5, "paise": 90200 }
      ],
      "paise": 266200,
      "centres": "Kagal, Bidri"
    }
  ]
}
```

- `total`: is tanker ki kul kitni slips hain, sirf is page ki nahi.
- `slips`: is page ki slips, har page par `size`, sabse chhota `no` pehle. Sirf dikhayi gayi fields, envelope ka kuch nahi.
- `cans`: sirf wo cans jo sour (khatte) nahi, slip wale order me, `paise` = `litres` × `rate`.
- Slip ka `paise`: un cans ka jod, koi can na ho to `0`.
- `centres`: un me se har can ka centre, usi order me, `", "` se joda hua. Jis centre ke do cans hain wo do baar aata hai. Cans na hon to `""`.
- Aakhri page ke baad wale page me `"slips": []` aur sahi `total` hota hai. Anjaan tanker: `{ "total": 0, "slips": [] }`.
