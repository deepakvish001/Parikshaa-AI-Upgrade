Page `/stock` dikhata hai ki ek town ke blood bank ke paas kitne bags hain. Har visit par wo `askBank(town)` se bank ko phone karta hai. Camp ke din saikdon log dekhte hain, aur phone ki wajah se bank kaam hi nahi kar pata. Ek minute purana number kaafi hai.

`app/stock/page.tsx` badlo, taaki bank ko **har town ke liye ek hi baar** phone jaaye aur uska jawab kuch minute rakha jaaye, dekhne wala koi bhi ho:

- `name` greeting me aata hai, `Hello Asha, this is the stock in Nashik.` Naam na ho to `Hello guest, …` likha hota hai.
- `sort=bags` se wo group pehle aata hai jiske sabse zyada bags hain. Uske bina groups bank wale order me rehte hain. Aaj `sort` kuch nahi karta.
- `town` ke chhote-bade letters aur aas-paas ke spaces se bank ko farak nahi padta. Unki wajah se ek aur phone nahi hona chahiye.
- Jis town me bank nahi, wahan ab bhi `We know no blood bank in Goa.` aata hai.

`/api/asks` dikhata hai ki site shuru hone ke baad har bank ko kitni baar phone gaya.

**Example.** In chaar visits me bank ko ek hi phone jaata hai, aur `/api/asks` `{"nashik": 1}` deta hai:

```
/stock?town=Nashik&name=Asha
/stock?town=Nashik&name=Ravi
/stock?town=Nashik&sort=bags
/stock?town=nashik
```
