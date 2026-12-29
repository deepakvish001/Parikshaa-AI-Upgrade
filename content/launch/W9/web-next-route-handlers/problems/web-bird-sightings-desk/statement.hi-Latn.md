**`app/api/sightings/route.ts` me `POST` poora karo taaki sirf sahi bird sightings judein.** Abhi wo jo bhi bheja jaaye maan leta hai. `GET`, `/sightings` page aur `lib/sightings.ts` taiyaar hain.

Sahi request aisi hoti hai:

```json
{"bird": "Snow pigeon", "count": 6}
```

- Jawab `201` hai, judi hui sighting ke saath: `{"id": 3, "bird": "Snow pigeon", "count": 6}`. Page use agli visit par dikhata hai.
- `bird` ek khaali na hone wala text hai. Kinaare ke spaces kaat diye jaate hain.
- `count` 1 ya usse bada poora number hai. Text `"6"` number nahi.
- Koi field galat ya missing ho to jawab `400`, **har** galat field ki ek entry ke saath aur kisi aur ki nahi: `{"errors": {"bird": "…", "count": "…"}}`. Shabd tumhare.
- Body JSON na ho, ya JSON object na ho, to `400` aur `{"errors": {"body": "…"}}`.
- `400` ke baad kuch nahi judta.
- Bhejne wale se sirf `bird` aur `count` liye jaate hain. Baaki sab, jaise `id`, chhod diya jaata hai.
