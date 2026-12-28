Sharma Kirana Store ke counter ke upar ek screen par price board dikhta hai. Us par chaar items aate hain, isliye wo page dar page chalta hai.

**`board.js` me `boardPage(products, page)` likho.** `server.js` taiyaar hai aur `GET /board?page=2` par ise call karta hai. `page` tumhe poora number ban kar milta hai, 1 ya usse zyada; baaki kisi bhi cheez ka jawab `server.js` `400` se deta hai.

Aaj naya kya hai: `toArray()` se pehle cursor ko bataya ja sakta hai ki kis order me chalna hai (`sort`), kitne documents chhod kar aage badhna hai (`skip`) aur zyada se zyada kitne dene hain (`limit`).

Teen fields wala object return karo:

| Field | Usme kya hai |
|---|---|
| `page` | jo page maanga gaya |
| `pages` | poore board me kitne pages hain |
| `items` | is page ke documents, poore, order me, zyada se zyada 4 |

- Sabse sasta item pehle aata hai. Ek hi daam wale items `name` se lagte hain, A se Z.
- Ye order poori dukaan me chalta hai, ek page se agle page tak.
- Aakhri page par 4 se kam items ho sakte hain. 8 items se 2 pages bante hain, 9 items se 3.
- Aakhri page ke baad `items` `[]` hota hai; `page` aur `pages` hamesha ki tarah aate hain.
- Jis dukaan me koi item nahi, uske 0 pages hain.

Example: 5 items wali dukaan, jisme sabse mehnga ghee hai. `GET /board?page=2` ka jawab

```json
{ "page": 2, "pages": 2, "items": [{ "_id": "0508", "name": "Ghee 1 l", "price": 640 }] }
```
