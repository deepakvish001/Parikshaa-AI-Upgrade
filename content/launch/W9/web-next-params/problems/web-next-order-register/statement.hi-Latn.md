Handloom fair ke stalls apne orders ek hi register me likhte hain. `/orders` page sirf pehle paanch dikhata hai.

**`app/orders/page.tsx` poora karo: ek page par paanch orders, aur ek baar me ek hall.** Kya dikhana hai ye address batata hai, jaise `/orders?hall=Silk&page=2`.

- `page` tabhi maana jaata hai jab wo 1 ya usse bada poora number ho, sirf digits me likha hua. Baaki sab ka, jaise `abc`, `0`, `-2`, `2.5`, `1e1` ya kuch nahi, matlab page 1 hai.
- Aakhir ke baad ka page **aakhri** page dikhata hai.
- `getOrders(hall)` ek hall ke orders deta hai, `getOrders()` saare. Khaali `hall` ka matlab saare halls.
- Jo key do baar di gayi ho, wo na di hui maani jaati hai.
- List ke neeche `Previous` aur `Next` links ke beech `Page 2 of 5` jaisi line hai. Pehle page par `Previous` nahi hota, aakhri par `Next` nahi.
- Ye links hall ko saath rakhte hain aur page hamesha likhte hain: `/orders?page=1`, ya `/orders?hall=Silk&page=2`, jisme hall pehle hai. Wo `Dye & Print` jaise hall ke liye bhi chalte hain.
- Jis hall me orders nahi, wahan sirf `No orders` dikhta hai: na list, na page wali line, na ye links.

Heading, halls ka menu aur order ka roop jaisa hai waisa rehta hai.

**Example.** `/orders?page=99` orders 121 se 123 aur `Page 5 of 5` dikhata hai. `Previous` `/orders?page=4` par le jaata hai.

Links wali line ke liye `pager` class achhi hai.
