Log is form se community hall maangte hain. Office alag-alag fields ke faults batata hai, ya clash (din liya ja chuka hai), ya receipt deta hai. Abhi mana ki gayi request bina kuch kahe kho jaati hai. **`hall-form.tsx` badlo.** Fields ki ids aur labels waise hi rakho.

- **Wait karte waqt** button disabled hai aur `Sending…` kehta hai. Na Enter, na doosra press doosri request bhejta hai.
- **Faults.** Server ka har text apne field ke paas ek element me hota hai jiski id `phone-fault` hai (field ki id, phir `-fault`). Field par `aria-invalid="true"` hota hai aur `aria-describedby` me wahi id. Focus pehle fault wale field me jaata hai.
- **Clash.** Server ka message `role="alert"` wale element me hota hai, aur focus **Day in May** me jaata hai.
- **User ka likha hua** faults ke baad bhi aur clash ke baad bhi chaaro fields me rehta hai.
- **Receipt.** `Booked. Your receipt is CH-501.` `role="status"` ke saath, aur saare fields khaali.
- Agla answer aane par purane faults, clash aur receipt hat chuke hote hain.

Page kabhi reload nahi hota. Practice line har answer ko rokti hai aur requests ginti hai. Type error ke saath Submit pass nahi hota.

**Example.** Meera ki request me phone `98`, din `17` aur guests `250` hain. Do faults aate hain, focus Phone me hai, aur Guests me ab bhi `250` likha hai.
