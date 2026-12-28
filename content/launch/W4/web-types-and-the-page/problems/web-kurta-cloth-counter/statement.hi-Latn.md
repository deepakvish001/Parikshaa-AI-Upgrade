Rehana Cloth House ek set ka kurta aur salwar ek hi than se kaatta hai. Page 2 aur 3 metre ke saath khulta hai aur kehta hai `23 m, ₹4,140`. **`counter.ts` ko theek karo**, taaki `#result` sahi bill dikhaye. Baaki files fixed hain.

- Bill dono lambaiyon ka milakar hai. `bill.ts` ka `billText` use likhta hai: metre saada number, paisa poore rupayon me commas ke saath, jaise `7 m, ₹1,260`.
- Page khulte hi bill dikhta hai, aur **Kurta (metres)** ya **Salwar (metres)** me har key par badalta hai.
- Lambai me point ke baad bhi kuch ho sakta hai: `2.5` aur `0.5` se `3 m, ₹540`.
- Fields me sirf numbers likhe jaate hain. Koi field khaali ho to `#result` kehta hai `Write both lengths.`
- `0` bhi lambai hai. Jise salwar nahi chahiye wo wahan `0` likhta hai, aur `2` ke saath `0` se `2 m, ₹360` aata hai.

**Types sahi baithne chahiye.** Jo file milti hai usme type errors hain. Pehle wale theek karne par naye dikh sakte hain: wo agla kadam batate hain. Jab tak ek bhi hai, Submit pass nahi hota. Unhe chup mat karao: `any` nahi, `as` nahi, `@ts-` comment nahi.

**Example.** `2` aur `3` ke saath page kehta hai `5 m, ₹900`.
