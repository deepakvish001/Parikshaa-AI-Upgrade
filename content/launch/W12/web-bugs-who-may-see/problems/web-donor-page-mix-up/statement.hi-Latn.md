**Dhoondho ki ek donor ko doosre ka page aur ek mahine me doosre mahine ke events kyun dikhte hain, aur theek karo; baaki har jawab waisa hi rahe.** Ek donor ne office me phone kiya:

> Maine apne pin se sign in kiya, aur page ne kaha **"Good morning, Mr Kulkarni"**. Main unke saare daan padh sakti thi, PAN bhi!

Clerk Mr Jadhav jodte hain: "Har subah pehle donor ko hamesha sahi page dikhta hai. Aur May dekhne ke baad June ne mujhe May ke events dikhaye. App har raat naye sire se shuru hoti hai."

**App ko kaise chalna chahiye**

- `/api/me/donations` aur `/api/me/certificate/2025-26` (tax ka saal; daan na ho to `404`) signed-in donor ke hain, aur `Cache-Control` me `no-store` rakhte hain. Bina sign in: hamesha `401`.
- `/api/menu` aur `/api/events?month=2026-06` sabke liye ek hain. Purana ledger slow hai: menu, aur har mahine ke events, ek baar padhe jaate hain, dobara nahi, koi bhi pooche, jab tak daan ya event na jude. `GET /ops/readings` ginta hai: `{"menu", "events", "gifts"}`.
- Clerk ka program `POST /api/gifts` aur `POST /api/events` bhejta hai. Agla jawab naya dikhata hai.
- Ledger busy ho: `503`, aur agli request phir koshish karti hai.

Try karo: `9822041001` pin `2714` (Mr Kulkarni), `9822041002` pin `6085` (Mrs Deshpande). Fixed files: `ledger.js` aur uska data (purana ledger, hamara nahi) aur style sheet.
