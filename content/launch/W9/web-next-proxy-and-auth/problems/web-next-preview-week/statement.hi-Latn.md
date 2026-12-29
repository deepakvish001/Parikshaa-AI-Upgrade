**`proxy.ts` likho taaki 12 January ko khulne se pehle site sirf testers dekh sakein.** Baaki har file taiyaar hai aur waisi hi rahegi.

- Tester ke paas cookie `preview` value `yes` ke saath hoti hai. Koi aur value nahi chalti.
- Is cookie ke saath har address hamesha ki tarah chalta hai.
- Iske bina har address `/coming-soon` par redirect hota hai, status `307` ke saath: pages, `/api/stories`, aur jo addresses hain hi nahi wo bhi.

Ye addresses **sabke liye** khule hain, proxy inhe redirect nahi kar sakta:

| Address | Kyun |
|---|---|
| `/coming-soon` | Wo page jo baaki sab dekhte hain |
| `/_next/` ke andar sab kuch | Pages ki style sheets aur scripts |
| `/logo.svg` | Masthead ka logo |
| `/api/health` | Hosting company yahan poochti hai ki site chal rahi hai |
| `/invite/` ke andar sab kuch | Testers ko cookie yahin milti hai. Ye route taiyaar hai |

Sirf yahi khule hain. `/stories/second-bridge-coming-soon` baaki stories jaisi story hai, bhale address `coming-soon` par khatam ho.

**Example:** reader `/newsroom` kholta hai aur `/coming-soon` par pahunchta hai, colours aur logo ke saath. Tester pehle `/invite/river-boat` kholta hai, jo cookie set karke front page le jaata hai. Uske baad `/newsroom` par newsroom dikhta hai.
