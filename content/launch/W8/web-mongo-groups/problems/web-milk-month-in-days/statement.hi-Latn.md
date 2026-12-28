Panchganga milk cooperative ke centres par ab taraazu har pour ka samay khud likhta hai. Collection `pours` me field `at` ek `Date` hai, yaani ek pakka pal:

```js
{ member: 14, centre: "Kagal", at: new Date("2026-12-01T05:15:00+05:30"), litres: 6.5 }
```

Office ko mahina din-ba-din dekhna hai, aur saal mahina-dar-mahina. Din aur mahine hamesha wahi hain jo **India ki ghadi** dikhati hai (UTC se 5 ghante 30 minute aage, poore saal). Upar wala pour 1 December ka hai. Server ki apni ghadi UTC par chalti hai.

**`reports.js` me `byDay(month)` aur `byMonth(year)` poore karo.** Dono ek-ek pipeline dete hain. `server.js` use `pours` par chalata hai aur jo nikle wahi bhej deta hai; us file ko aap badal nahi sakte. `month` aur `year` text me aate hain aur hamesha sahi hote hain.

**`GET /reports/days?month=2026-12`** ka jawab `200` aur us mahine ke har us din ka ek object hai jis din kam se kam ek pour hua:

```json
[
  { "day": "2026-12-01", "litres": 14.5, "pours": 3 },
  { "day": "2026-12-02", "litres": 7, "pours": 1 },
  { "day": "2026-12-31", "litres": 4.5, "pours": 1 }
]
```

**`GET /reports/months?year=2026`** ka jawab `200` aur us saal ke har us mahine ka ek object hai jisme kam se kam ek pour hua:

```json
[
  { "month": "2026-10", "litres": 4, "pours": 2 },
  { "month": "2026-11", "litres": 11, "pours": 2 },
  { "month": "2026-12", "litres": 26, "pours": 5 }
]
```

`litres` kul jod hai, `pours` matlab kitne pours hue. Dono lists sabse pehle wale se sabse baad wale tak jaati hain. Kisi aur mahine ya saal ka kuch bhi unme nahi hona chahiye. Bina pour wale din aur mahine chhod diye jaate hain; ek bhi na ho to jawab `[]` hai. Koi aur field nahi honi chahiye.
