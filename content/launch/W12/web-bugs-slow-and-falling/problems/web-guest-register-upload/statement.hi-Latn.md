**Dhoondho ki bade uploads se memory khatam aur ek report se saari screens kyun rukti hain, aur theek karo; baaki har jawab waisa hi rahe.** Union likhti hai:

"Har mahine hamare offices guest register jama karte hain, police ke liye. 1 tareekh ko sab ek saath bhejte hain, aur hamara chhota computer kehta hai 'out of memory' aur app gaayab. Aur jab koi lambe register par 'Seen twice' dabata hai, to baaki saari screens ruk jaati hain."

**App ko kaise chalna chahiye**

- Ek line, ek guest: `2026-10-02|Cardamom Rest|Anil Kapoor|4417|India`, jahan 4417 ID card ke aakhri digits hain.
- `POST /api/registers/2026-11` text leta hai aur jawab deta hai `201` aur `{"month": "2026-11", "guests": 200, "abroad": 57}`. `GET` use wapas deta hai, akshar-akshar wahi.
- **Jo aa chuka hai wo folder `registers/` me hota hai, kisi bhi naam se, baaki ke aane se pehle.** Jo register beech me toot jaaye, wo us mahine ke purane register ko waisa hi chhodta hai. 50 MB se upar: `413`.
- `GET /api/registers/2026-10/twice` batata hai kaun ek se zyada baar aaya, pehli visit ke order me: `{"name": "Anil Kapoor", "lines": [1, 5, 9]}`. Wahi guest matlab wahi digits aur wahi naam; capital letters aur extra spaces nahi gine jaate. Ismein har guest par zyada se zyada 10 looks lagte hain: `GET /ops` me `looks` unhe ginta hai.

Fixed hain: `sender.js`, aazmane ke liye ek dheema office (`POST /ops/send {"guests": 200}`; aage tabhi bhejta hai jab `registers/` me kuch naya dikhe), `book.js`, October ka register, style sheet.
