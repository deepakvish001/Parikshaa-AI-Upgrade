**`app/orders/page.tsx` poora karo: ek page par paanch orders, aur ek baar me ek hall.** Abhi `/orders` sirf pehle paanch dikhata hai. Kya dikhana hai ye address batata hai, jaise `/orders?hall=Silk&page=2`.

- `page` tabhi maana jaata hai jab wo 1 ya usse bada poora number ho, sirf digits me. Baaki sab, jaise `abc`, `0`, `-2`, `2.5`, `1e1` ya kuch nahi, matlab page 1.
- Aakhir ke baad ka page **aakhri** page dikhata hai.
- `getOrders(hall)` ek hall ke orders deta hai, `getOrders()` saare. Khaali `hall` matlab saare halls.
- Jo key do baar di ho, wo na di hui maani jaati hai.
- List ke neeche `Previous` aur `Next` links ke beech `Page 2 of 5` hai. Pehle page par `Previous` nahi, aakhri par `Next` nahi.
- Ye links hall saath rakhte hain aur page hamesha likhte hain: `/orders?page=1`, ya `/orders?hall=Silk&page=2`, hall pehle. Wo `Dye & Print` jaise hall ke liye bhi chalte hain.
- Bina orders wale hall me sirf `No orders`: na list, na page line, na ye links.

Heading, hall menu aur order ka roop waisa hi rehta hai.

**Example.** `/orders?page=99` orders 121 se 123 aur `Page 5 of 5` dikhata hai. `Previous` `/orders?page=4` par le jaata hai.

Links wali line ke liye `pager` class achhi hai.
