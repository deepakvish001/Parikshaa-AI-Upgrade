Ratan Singh Mandawa me Chhoti Haveli naam ka homestay chalate hain. Wo likhte hain:

> "Mrs Banerjee ne September me ₹4,000 ka advance bheja aur 6 October ko ₹3,500 aur. Phir bhi 15 tareekh ko jab wo gayi, unke bill me **sirf ₹3,500** kate, aur unhone baaki sab de diya. Mujhe itni sharam aa rahi hai! Aur kis-kis se maine zyada maang liya? Mera accountant kitaabein seedhe database se padhta hai, isliye wahan bhi sahi hona chahiye."

**App ko kaise chalna chahiye**

- `POST /api/bookings/118/payments` `{"kind": "advance", "amount": 2000}` paise leta hai, `201`. `kind` ya to `advance` hai, ya jaate waqt ka `final`; `amount` 1 se shuru hone wale poore rupaye hain, nahi to `400`. Dono hisson me aa sakte hain.
- Database me `payments` me aaj tak liya gaya har payment hai, aur wo sahi hai. Cancel kiya hua (`POST /api/payments/71/cancel`: `200`, doosri baar `409`) kahin nahi gina jaata.
- `bookings` me `advance` aur `final` wo hain jo us kism ka diya gaya. `fromBook` hamari purani kaagaz ki kitaab ka advance hai: uske liye koi payment nahi, par wo `advance` me ginta hai.
- `/api/bookings/118/bill` dono aur `due` dikhata hai; 0 se neeche ho to hum paise wapas dete hain. `/api/bookings` bhi `due` dikhata hai.
- Server jaise hi jawab dene lage, poora `bookings` sahi hai, har restart ke baad bhi.

Page ka CSS fixed hai. Packages: `express`, `mongodb`. Server `process.env.PORT` par sunta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
