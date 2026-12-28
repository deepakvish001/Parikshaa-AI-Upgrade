**Shalini Bundela, Neem Tree House, Orchha:**

"Saare guests ke liye ek hi tablet hai, aur do pareshaniyan hain.

Saturday ko Room 4 ke Kapoor parivaar ne sign in kiya, aur chaar baje Sign out dabaya. Baad me tablet atak gaya, to mere helper ne uski dopahar wali copy wapas daal di. Room 2 ke Mathew ji ke saamne Room 4 ka bill khul gaya, ₹9,640! Un logon ne sign out **kiya tha**.

Aur khaana koi order nahi kar paata. Guest sign in karta hai, bill dikhta hai, par 'My food orders' har baar kehta hai 'Please sign in'."

**App ko kaise chalna chahiye**

- `POST /stay/sign-in` `{"room": "4", "code": "7412"}`. Room 2 ka code `3096` hai, Room 7 ka `5581`. Ek sign in se bill **aur** kitchen dono khulte hain, aur browser use ek cookie me saath le jaata hai, `stay`.
- `POST /stay/sign-out` (`204`) us sign in ko hamesha ke liye khatam karta hai. Tablet ki usse pehle ki copy ko har jagah `401` milta hai.
- Guest ka apna phone, jo usi room me signed in hai, signed in rehta hai.
- `GET /stay/bill`, `GET /kitchen/orders` aur `POST /kitchen/orders` `{"dish": "chai", "plates": 2}` (`201`) sirf signed-in guest ke liye chalte hain, aur sirf uske apne room ke liye. Warna `401`. `GET /kitchen/menu` sabke liye hai.
- Jo order hota hai wo bill me judta hai.

`data/` aur `public/style.css` fixed hain. Server `process.env.PORT` par sunta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
