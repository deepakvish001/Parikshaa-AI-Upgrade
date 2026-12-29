**Dhoondho ki saamne rakhe cylinders "pehle laut chuke" kyun dikhte hain, aur theek karo; baaki har jawab waisa hi rahe.** Desk clerk likhta hai:

> "Mrs Pinto apni bakery band kar rahi hain. Aaj subah wo aakhri do cylinder, MG-2075 aur MG-3310, deposit ke liye laayi. Main button dabata hoon, aur screen kehti hai **Already returned, see receipt 41**. Mere saamne khade hain! Hamari practice copy par Anil Naik ka ek wapas kiya, wo ho gaya. Wo chaar baje phir aayengi."

## App kaise chalni chahiye

- `POST /api/connections/3127/returns`, `{"serials": ["MG-2075", "MG-3310"]}` ke saath, cylinder wapas leta hai: `201` aur receipt (`no`, `serials`, `deposit`, `bills`, `paid`…).
- `deposit` sirf laaye gaye cylinders ka hai. Khule bill usme se kat-te hain: `bills` kata hua hissa, `paid` jo haath me jaata hai. Bill ka baaki hissa `unpaid` rehta hai.
- Ek ghar apne cylinder alag-alag din la sakta hai. Har ek ka paisa ek hi baar milta hai. Bataye gaye me se ek bhi pehle laut chuka ho to poora return mana: `409`, aur kuch nahi badalta. Kisi aur ka cylinder `422`, koi na bataya `400`, aisa connection na ho `404`.
- `GET /api/connections/:no` account dikhata hai, `GET /api/receipts` receipts aur unka jod, `paidOut`.

`.json` files, agency ki kitaabein, aur page ka CSS fixed hain. Server `process.env.PORT` par sunta hai.
