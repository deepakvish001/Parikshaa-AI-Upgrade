**Vinod Agrawal, Annapurna Gas, Satna:**

"Rekha Sahu ji ne apne cylinder ka do din intezaar kiya, booking 512. Hamare register me likha tha **Delivered, 18 November, 11:20**, isliye koi gaya hi nahi. Van chalane wale Raju ne use chhua bhi nahi: booking ki history me uska number nahi, **30412** hai, doosri gali ka ek customer! 'Mark delivered' button sirf hamare page par hai; customers ke page par nahi, maine dekha hai. Usne kiya kaise? Maine 512 ko wapas booked kar diya hai. Dekhiye ki wo waisa hi rahe."

**App ko kaise chalna chahiye**

- `POST /api/sign-in` `{"number": "30877", "pin": "4406"}` Rekha hain. Rohit `30412` hai, pin `7185`. Office ka Raju `90007` hai, pin `2230`. Sign in ke bina: `401`.
- `PATCH /api/bookings/512` `{"status": "delivered"}` ya `"cancelled"` us booking ko badalta hai jo abhi `booked` hai: `200` aur booking. Baad me `409`; koi aur status ho to `400`.
- Customers book karte hain (`POST /api/bookings`), apni bookings dekhte hain (`GET`), aur apni cancel kar sakte hain. Doosre ki cancel karne par: `404`, `{"error": "No such booking"}`.
- Baaki sab office ka hai: delivered likhna, van (`PUT /api/bookings/512/van` `{"van": "Van 1"}`), booking ki `/history`, `/api/office`. Jo bhi customer koshish kare use `403`, `{"error": "Office only"}` mile, aur kuch na badle.
- Office saari bookings dekhta hai, aur koi bhi cancel kar sakta hai.

`data/` aur `public/style.css` fixed hain: hamare records, aur page ka look. Server `process.env.PORT` par sunta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
