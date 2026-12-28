Lunch ke baad log phone par apne tiffin ko rate karte hain: kuch stars aur ek chhota note. `GET /ratings` wali list chal rahi hai. Lekin jo bhi rating bheji jaati hai use `500` milta hai, aur log kehta hai ki `undefined` me se `stars` nahi padha ja sakta.

**`server.js` me `POST /ratings` ko chalu karo**, tab ke liye bhi jab JSON na aaye.

| Request | Status | Jawab |
|---|---|---|
| `POST /ratings`, JSON body ke saath | `201` | wo rating: uske `stars` aur uska `note` |
| `POST /ratings`, na body hai na type | `400` | `{"error": "Send the rating as JSON"}` |
| `POST /ratings`, kisi aur type ki body, jaise `text/plain` | `400` | wahi error |
| `GET /ratings` | `200` | ab tak rakhi gayi saari ratings, sabse purani pehle |

- JSON ke saath header `Content-Type: application/json` aata hai. Iske bina body nahi maani jaati, chahe uska text JSON jaisa dikhe.
- Dono fields waise hi rakhi jaati hain jaise bheji gayi. `0` stars bhi ek rating hai, aur khaali note wali bhi.
- `400` ke baad kuch bhi rakha nahi jaata.

**Example.** `POST /ratings` par ye body bheji jaati hai:

```json
{"stars": 4, "note": "Dal was hot, rotis were cold"}
```

Status `201` hai, aur jawab me wahi JSON hai.

Phone hamesha dono fields bhejta hai, isliye unhe check karne ki zaroorat nahi.
