**`answer(request, table)` likho: conditional request ka status aur bheje gaye bytes do.** Server ke ek timetable ka **tag** (har version ka naya), aakhri badlaav ka time aur bytes me size hai.

Tag double quotes mein likha jaata hai: `"v7"`. Aage `W/` ho, `W/"v7"`, to wo **weak** hai. Quotes ke andar spaces aur quotes ke alawa koi bhi sign ho sakta hai, comma bhi.

Request `GET`, `HEAD`, `PUT` ya `DELETE` hai aur uske saath ye headers ho sakte hain:

- `If-Match` ya `If-None-Match`: tags ki list, beech mein comma, shayad ek space uske pehle aur ek baad mein, ya bina quotes ka akela `*`, jo har tag se match karta hai.
- `If-Modified-Since`: ek time, yahan ek whole number.

Tags compare karne ke do tareeke hain. **Strict:** dono weak nahi hain aur unke quotes wale hisse barabar hain. **Loose:** quotes wale hisse barabar hain, `W/` ho ya na ho. Bade aur chhote letters alag hain.

Server is kram mein faisla karta hai:

1. `If-Match` hai: agar wo `*` nahi hai aur list ka koi tag timetable ke tag se strict tareeke se barabar nahi, to jawab `412` hai.
2. `If-None-Match` hai: agar wo `*` hai, ya list ka koi tag timetable ke tag se loose tareeke se barabar hai, to jawab `GET` aur `HEAD` ke liye `304` hai, aur baaki ke liye `412`.
3. `If-None-Match` **nahi** hai, `If-Modified-Since` hai, aur method `GET` ya `HEAD` hai: agar aakhri badlaav diye gaye time ke baad ka nahi hai, to jawab `304` hai.
4. Baaki har case mein request poori hoti hai: `GET` aur `HEAD` ke liye `200`, `PUT` aur `DELETE` ke liye `204`.

Sirf `200` wala `GET` timetable ke bytes bhejta hai; baaki har jawab unmein se 0 bhejta hai.

`[status, bytes]` return karo. `request` me `method`, `ifMatch`, `ifNoneMatch` (texts) aur `since` (number); jo header nahi wo `null`. `table` me `tag`, `changed`, `size`. Koi request timetable sach me nahi badalti. Asli servers time ko date ki tarah likhte hain.
