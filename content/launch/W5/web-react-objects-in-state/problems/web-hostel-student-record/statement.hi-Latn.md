Hostel office student ka record pehle draft me badalta hai, aur saved record uske paas dikhta hai. Abhi usme koi likh nahi sakta. **`student-record.jsx` me component `StudentRecord` ko chalao.** Baaki files fixed hain. Ids `letter` aur `saved`, labels aur buttons ke naam waise hi rakho.

- **Draft.** Wo `student.js` ke record ke barabar shuru hota hai. Fields Room, Guardian, Phone, City aur PIN code draft dikhate hain, aur har badlav turant draft me jaata hai. Jo tumne nahi badla wo waisa hi rehta hai. Bana hua component `Field` `onText` ko naye text ke saath bulata hai.
- `#letter` hamesha batata hai ki draft ke hisaab se chitthi kahan jaayegi, usi roop me jo `letterTo` deta hai.
- **Saved record.** Card `#saved` saved record ka student, room, phone aur `letterTo` dikhata hai. Likhne se ye card kabhi nahi badalta.
- **Save** draft ko saved record bana deta hai. Uske baad card phir agle Save ka intezaar karta hai.
- **Put back** draft ko us record ke barabar kar deta hai jo aakhri baar save hua. Abhi tak kuch save nahi hua to wo `student.js` wala hai.

**Example.** City me `Pune` aur PIN code me `411004` likho. `#letter` kehta hai `Meena Patil, 14 Canal Road, Pune 411004`. Card ab bhi kehta hai `Meena Patil, 14 Canal Road, Nashik 422001`.
