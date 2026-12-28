## Samasya

**Number wale notices ka board rakho aur har request ka jawab web server ki tarah do.**

```text
Input                            Output
7                                201 | Location: /notices/1
POST /notices Water comes at 6   200 | Content-Length: 16 | Water comes at 6
GET /notices/1                   200 | Content-Length: 16
HEAD /notices/1                  405 | Allow: GET, HEAD, PUT, DELETE
PATCH /notices/1                 204
DELETE /notices/1                404
GET /notices/1                   404
GET /news
```

Text `Water comes at 6` mein 16 letters hain, isliye `GET` aur `HEAD` dono `Content-Length: 16` kehte hain. `PATCH` ko mana kiya jaata hai, allowed methods ki list ke saath. `DELETE` ke baad wahi `GET` 404 deta hai.

## Samasya samjho

- Pehle path dekha jaata hai, phir method, phir ye ki notice hai ya nahi.
- Use ho chuka number `DELETE` ke baad kabhi wapas nahi aata.
- `GET` aur `HEAD` board ko kabhi nahi badalte.

> **Note:** RFC 9110 `GET` aur `HEAD` ko safe kehta hai, kyunki wo sirf padhte hain. `PUT` aur `DELETE` idempotent hain: do baar bhejo to bhi board waisa hi rehta hai jaise ek baar bhejne par. Doosra `POST` doosra notice banata hai, isiliye browser form dobara bhejne se pehle poochta hai.

## Hal tak pahuncho

### Example 1: board par ek subah

`PUT /notices/3 a` par 201 milta hai aur sabse bada number 3 hai. `DELETE /notices/3` par 204. `POST /notices b` par 201, `Location: /notices/4` ke saath. `GET /notices` ki body `1` hai.

**Kyun ye example?** `POST` se pehle board khaali tha, phir bhi naya number 4 hai.

### Brute force

Har request ke liye saare notices ki list mein dhoondho. 20000 requests par ye kuch sau million steps ho sakte hain, aur fayda kuch nahi.

### Optimal

Pehle path ki kism tay karo: board, ek notice, ya anjaan. Phir us kism ke methods dekho. Texts ek `Map` mein hain, aur ek alag number, ab tak ka sabse bada, `POST` aur `PUT` se badhta hai. `HEAD` wahi code chalata hai jo `GET`, bas body chhod deta hai.

## Code likho

Ek `Board` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: Notice hai ya nahi, ye poochne ke liye `if (notices.get(n))` likhna. Khaali text false gina jaata hai, isliye notice gayab lagta hai. `has` use karo.

**Pehle path, phir method, phir notice: jawab hamesha saaf rahega.**
