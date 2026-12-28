## Maine kya dekha

"Har subah pehle donor ko sahi page dikhta hai", ye shikayat ka sabse kaam ka vaakya tha. Jo galti is par tiki ho ki **pehle kaun aaya**, wo sign-in me nahi hai aur ledger me bhi nahi. Kahin kuch yaad rakha ja raha hai.

To maine app restart kiya, Mr Kulkarni ban kar sign in kiya aur `/api/me/donations` maanga. Phir Mrs Deshpande ban kar sign in kiya aur dobara maanga. Unhi ka page aaya. Maine `GET /ops/readings` dekha: `gifts` 1 par tha. Mrs Deshpande ke sawaal ke liye ledger padha hi nahi gaya tha.

## Galti kahan thi

Ledger ke bina jawab kaun de sakta hai? `cache.js`. Uski do lines dono shikayat samjha deti hain:

```js
const key = req.path;
if (kept.has(key)) return res.json(kept.get(key));
```

Key wahi sawaal hai jo cache samajhta hai. Usme sirf path hai, isliye use nahi pata ki **kaun** pooch raha hai, aur ye bhi nahi ki **kaun sa mahina**, kyunki `?month=2026-06` `req.path` ka hissa nahi hota. Aur `server.js` `keep` ko `/api` ki har cheez ke aage rakhta hai, `me.js` ke ye dekhne se pehle ki koi signed in hai ya nahi. Signed-out visitor ko bhi rakha hua page mil jaata tha.

## Repair

Do tarah ke jawab do raaste jaate hain. Personal jawab cache se milte hi nahi:

```js
app.use("/api/me", me);
app.use("/api", keep, open);
```

Sabke liye wale jawab usme rehte hain, poore address ke hisaab se: `const key = req.originalUrl`.

Ek cheez bachi. `keep` browser ko aur raaste ki har machine ko `Cache-Control: public` bhi keh raha tha. `me.js` ka pehla kadam ab `private, no-store` kehta hai, taaki koi aur bhi hamare liye wo page na rakhe.

## Chhoti repair kam kyun padti hai

- **Key me insaan jodna** Mrs Deshpande ko unka page deta hai aur June me May chhod deta hai. Menu ki key me bhi insaan aa gaya to ledger har donor ke liye phir padha jaata hai.
- **Cache hi hata dena** har jawab sahi kar deta hai, aur wahi slow ledger wapas le aata hai jiske liye cache bana tha.
- **Sirf `/api/me/donations` ko bahar rakhna** certificate ko bhool jaata hai, jisme wahi PAN hai.
- **`path.startsWith("/me")` dekhna** `/menu` ko bhi pakad leta hai.

## Ise pehle kaise dekhein

Har rakhe hue jawab ke liye ek sawaal poocho: ye jawab kis cheez se badal sakta hai? Insaan, mahina, bhasha, sab key me aana chahiye, warna wo jawab cache me nahi aana chahiye. Aur test do logon se karo, ek se kabhi nahi. Ek hi test user ho to sabka saajha page bilkul sahi lagta hai.

## Poora solution

[[code-tabs]]
