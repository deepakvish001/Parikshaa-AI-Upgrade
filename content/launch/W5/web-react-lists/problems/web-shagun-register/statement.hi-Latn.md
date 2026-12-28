Shaadi ke baad ghar wale shagun ke envelopes lekar baithte hain aur sabko thank you kehte hain. Filters lag jaate hain, par list sunti nahi. **`register.jsx`, `filters.jsx` aur `envelope-row.jsx` badlo** taaki sab saath chalein. Baaki files fixed hain. Texts, labels, class `name` aur id `summary` waise hi rakho.

- Envelope tab dikhta hai jab wo **teeno** filters me fit ho:
  - **Name**: naam me wo text ho. Bade ya chhote letters se fark nahi padta, kinaron ke spaces se bhi nahi. Khaali ho to sab fit hain.
  - **Side**: `All`, `Bride` ya `Groom`.
  - **Only not thanked yet**: jinpar **Thanked** ka tick hai wo nahi dikhte.
- **`#summary`** jo dikh raha hai use ginta aur jodta hai: `8 envelopes, ₹12,654`, ya `1 envelope, ₹501`. Kuch fit na ho to wo kehta hai `No envelope fits these filters`.
- **Thanked ka tick** turant gina jaata hai. **Only not thanked yet** on ho to wo envelope list se chala jaata hai, aur `#summary` bhi badalta hai.
- Filters phir hata do to saare envelopes `envelopes` wale order me wapas aate hain, aur har tick usi insaan ke paas rehta hai.

**Example.** Name me `Joshi` likho: `3 envelopes, ₹6,701`. Phir `Groom` chuno: Suresh Joshi aur Nikhil Joshi, `2 envelopes, ₹5,601`.
