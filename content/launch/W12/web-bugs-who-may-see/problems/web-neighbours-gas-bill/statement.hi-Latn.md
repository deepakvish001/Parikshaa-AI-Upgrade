**Farida Khan, consumer 40218, ne Annapurna Gas, Rewa ko likha:**

"Sunday ko maine aapke page par apna October ka bill, 7031, khola. Bill ka number upar address me dikhta hai, isliye wapas aane ke liye maine use khud type kiya, aur galti se **7013** likh diya. Khul gaya 16 number wale Mahesh Tiwari ka bill: unka naam, unka address, teen cylinder, ₹2,568. Mujhe laga tha ki page kahega aisa koi bill nahi hai. Agar main unka padh sakti hoon, to mera kaun padh raha hai?"

**App ko kaise chalna chahiye**

- `POST /api/sign-in` `{"number": "40218", "pin": "6241"}`. Padosi `40281` hain, pin `3907`. Office ki Anita `90001` hain, pin `8080`. Logon ko number se pehchana jaata hai: do consumers ka naam ek ho sakta hai.
- `GET /api/bills` aapke bills ki list hai, `GET /api/bills/7031` ek bill, `GET /api/bills/7031/receipt` uski receipt, text me (jab tak paid nahi, `409`).
- Jo bill aapka nahi hai, uska jawab bilkul waisa hi ho jaisa us bill ka jo hai hi nahi: `404` aur `{"error": "No such bill"}`.
- Office (`"role": "staff"`) har bill aur har receipt dekhta hai.
- Sign in ke bina in sab ka jawab `401` hai.

`data/` aur `public/style.css` fixed hain: agency ke apne records, aur page ka look. Server `process.env.PORT` par sunta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
