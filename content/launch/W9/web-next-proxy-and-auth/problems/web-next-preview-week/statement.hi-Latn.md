Nadipur Today ki nayi site 12 January ko khulegi. Tab tak use sirf kuch testers dekh sakte hain. Baaki sabko ek hi page milta hai jo kehta hai "coming soon".

**`proxy.ts` likho.** Baaki har file taiyaar hai aur waisi hi rahegi.

- Tester ke paas cookie `preview` hoti hai jiski value `yes` hai. Koi aur value nahi chalti.
- Is cookie ke saath har address hamesha ki tarah chalta hai.
- Iske bina har address `/coming-soon` par redirect hota hai, status `307` ke saath: pages, `/api/stories`, aur wo addresses bhi jo hain hi nahi.

Ye addresses **sabke liye** khule hain, aur proxy inhe redirect nahi kar sakta:

| Address | Kyun |
|---|---|
| `/coming-soon` | Wo page jo baaki sab dekhte hain |
| `/_next/` ke andar sab kuch | Pages ki style sheets aur scripts |
| `/logo.svg` | Masthead ka logo |
| `/api/health` | Hosting company yahan poochti hai ki site chal rahi hai ya nahi |
| `/invite/` ke andar sab kuch | Testers ko cookie yahin milti hai. Ye route taiyaar hai |

Sirf yahi khule hain. `/stories/second-bridge-coming-soon` baaki stories jaisi hi ek story hai, bhale hi uska address `coming-soon` par khatam hota hai.

**Example:** ek reader `/newsroom` kholta hai aur `/coming-soon` par pahunchta hai, colours aur logo ke saath. Tester pehle `/invite/river-boat` kholta hai, jo cookie set karke front page par le jaata hai. Uske baad `/newsroom` par newsroom dikhta hai.
