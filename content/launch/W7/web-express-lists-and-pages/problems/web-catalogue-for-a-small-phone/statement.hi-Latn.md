Stall ka catalogue saste phones par kam data ke saath padha jaata hai. App ko sirf wahi fields chahiye jo wo dikhata hai, aur agle page ka address. **`server.js` me `GET /books` poora karo.** `books.js` ka `findPage`, jise aap badal nahi sakte, aapke liye search karta hai aur page kaatta hai. Server `process.env.PORT` par sunta hai, aur aap `express` import kar sakte hain.

| Method | Address | Body | Status | Jawab |
|---|---|---|---|---|
| `GET` | `/books?q=…&page=…&limit=…&fields=…` | nahi | `200` | `{items, page, limit, total, pages}` |
| wahi, field jo allowed nahi | | nahi | `400` | `{error, allowed}` |

**`fields`** naamon ki list hai, beech me comma. Tab har item me yahi fields hote hain, aur koi nahi. Na bheja ho to `id`, `title`, `author` aur `price`: buyer bas itna hi dekh sakta hai. Koi bhi aur naam `400` hai, `sellerPhone` bhi, khaali naam bhi (`fields=`, `id,,title`), aur space wala bhi. `error` aapka apna text hai; `allowed` me chaaron naam hain, kisi bhi kram me.

**`Link` header** aage ka raasta deta hai. `prev` tab hota hai jab `page` 1 se bada ho, `next` jab `page` `pages` se kam ho; `prev` pehle aata hai. Dono na hon to `Link` header hota hi nahi.

- Har address caller ka apna hai, bas `page` badla hua, apni purani jagah par. `page` na bheja gaya ho to wo aakhir me lagta hai. Jo naam aap nahi jaante, wo bhi rehte hain.
- Query waise likhi jaati hai jaise `URLSearchParams` likhta hai: comma `%2C`, space `+`.

Har naam zyada se zyada ek baar aata hai; `page` aur `limit` hamesha sahi hain.

`GET /books?fields=id,title&page=2&limit=2` ye header, ek hi line me, aur ye body deta hai:

```
Link: </books?fields=id%2Ctitle&page=1&limit=2>; rel="prev", </books?fields=id%2Ctitle&page=3&limit=2>; rel="next"
```

```json
{
  "items": [{ "id": 3, "title": "Salt & Sugar" }, { "id": 4, "title": "C++ Exam Papers" }],
  "page": 2, "limit": 2, "total": 8, "pages": 4
}
```
