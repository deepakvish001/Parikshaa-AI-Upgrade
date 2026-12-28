Panchganga milk cooperative ki dairy gaadhe doodh se ghee banati hai aur patla doodh packets me bharti hai. Isliye har shaam use din ka doodh fat ke hisaab se baanta hua chahiye. Har pour collection `pours` me ek document hai:

```json
{ "member": 14, "day": "2026-12-01", "litres": 6.5, "fat": 4 }
```

**`reports.js` me `fatBands(pours, day)` poora karo.** Use collection aur ek din milta hai aur wo ek list lautata hai; database ko jitni baar chaaho call karo. `server.js` wahi list bhejta hai; us file ko aap badal nahi sakte.

**`GET /reports/fat?day=2026-12-01`** ka jawab `200` hai aur **hamesha yahi paanch lines, isi order me**:

```json
[
  { "from": 3, "to": 3.5, "pours": 1, "litres": 3 },
  { "from": 3.5, "to": 4.5, "pours": 2, "litres": 11.5 },
  { "from": 4.5, "to": 6, "pours": 0, "litres": 0 },
  { "from": 6, "to": 10, "pours": 1, "litres": 4 },
  { "from": null, "to": null, "pours": 1, "litres": 2.5 }
]
```

- Pehli chaar lines bands hain. `from` aur `to` tay hain, jaise upar. `pours` matlab us din ke kitne pours is band me aate hain, `litres` unke litres ka jod.
- Theek kinaare wala pour us band ka hai jo wahan se shuru hota hai: fat 3.5 doosri line me hai, pehli me nahi.
- Aakhri line baaki sab ke liye hai: 3 se kam fat, 10 ya zyada fat, aur wo pours jo kabhi test nahi hue. Unme `fat` `null` hai ya field hai hi nahi.
- Khaali line bhi rehti hai, `0` aur `0` ke saath. Jis din koi pour nahi, us din paanchon aisi hain.
- Koi aur field nahi honi chahiye.
