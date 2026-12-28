Walkers phone ke ek app se wo pakshi bhejte hain jo unhone dekhe. `/sightings` page sabko dikhata hai. Kabhi-kabhi app bakwaas bhejta hai, aur site sab kuch maan leti hai.

**`app/api/sightings/route.ts` me `POST` poora karo.** `GET`, page aur `lib/sightings.ts` taiyaar hain.

Sahi request aisi hoti hai:

```json
{"bird": "Snow pigeon", "count": 6}
```

- Jawab `201` hai, us sighting ke saath jaise wo judi: `{"id": 3, "bird": "Snow pigeon", "count": 6}`. Page use agli visit par dikhata hai.
- `bird` ek text hai jo khaali nahi. Kinaare ke spaces kaat diye jaate hain.
- `count` 1 se upar ka poora number hai. Text `"6"` number nahi hai.
- Koi field galat ho ya na ho, to jawab `400` hai, **har** galat field ki ek entry ke saath, aur kisi aur ki nahi: `{"errors": {"bird": "…", "count": "…"}}`. Shabd tumhare apne hain.
- Body JSON na ho, ya JSON object na ho, to jawab `400` aur `{"errors": {"body": "…"}}` hai.
- `400` ke baad kuch juda nahi hota.
- Bhejne wale se sirf `bird` aur `count` liye jaate hain. Aur jo bhi bheja jaaye, jaise koi `id`, chhod diya jaata hai.
