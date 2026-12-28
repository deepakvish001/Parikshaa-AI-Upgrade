**Vinod Agrawal, Annapurna Gas, Satna:**

"Mrs Rekha Sahu waited two days for her cylinder, booking 512. Our register said **Delivered, 18 November, 11:20**, so nobody went. Raju, who drives the van, never touched it: the booking's history shows not his number but **30412**, a customer from another street! Only our page has the button 'Mark delivered'; customers have none, I looked. How did he do it? I have set 512 back to booked. Please see that it stays so."

**How the app should work**

- `POST /api/sign-in` `{"number": "30877", "pin": "4406"}` is Rekha. Rohit is `30412`, pin `7185`. Raju, from the office, is `90007`, pin `2230`. Without a sign-in: `401`.
- `PATCH /api/bookings/512` `{"status": "delivered"}` or `"cancelled"` changes a booking that is still `booked`: `200` and the booking. Later it is `409`; any other status is `400`.
- Customers book (`POST /api/bookings`), see their own bookings (`GET`), and may cancel their own. Cancelling another's: `404`, `{"error": "No such booking"}`.
- All else is the office's: marking delivered, the van (`PUT /api/bookings/512/van` `{"van": "Van 1"}`), a booking's `/history`, `/api/office`. Any customer who tries gets `403`, `{"error": "Office only"}`, and nothing changes.
- The office sees all bookings, and may cancel any.

`data/` and `public/style.css` are fixed: our records, and the look of the page. The server listens on `process.env.PORT`.

**Find the cause and repair it; every other answer must stay as it is.**
