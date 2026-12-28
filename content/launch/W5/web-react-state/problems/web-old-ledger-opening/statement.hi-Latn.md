Munshi ji pichhle saal ka hisaab badi laal books me ek cupboard me rakhte hain. Nayi desk chalti hai, par tumhari har key par cupboard tak jaati hai. **`ledger-desk.jsx` me component `LedgerDesk` ko theek karo.** Baaki files fixed hain. Label, buttons aur id `balance` waise hi rakho.

`ledger.js` ka `readLedger(book)` kisi book ka purana balance number me deta hai. Har call ek trip hai, aur page trips ginta hai.

- `#balance` purana balance aur jo kuch joda gaya, dono milakar dikhata hai, jaise `₹860`. Kisi book ka purana balance `₹0` bhi ho sakta hai.
- **Add**, ya field me Enter, amount jodta hai aur field khaali karta hai. Jo amount 1 se shuru hone wala poora number na ho, usse kuch nahi badalta.
- **Rub out** jo kuch joda gaya use hata deta hai. Phir se purana balance dikhta hai.
- Desk ek baar khul gayi to **aur koi trip nahi**: na type karne par, na Add par, na Rub out par.

Doosri book nayi desk shuru karti hai, aur apna trip kar sakti hai. `main.jsx` ye pehle se karta hai.

**Count from zero** page par trips ko 0 kar deta hai, taaki tum test kar sako.

**Example.** Seed shop me `₹860` hai. Count from zero dabao, 40 type karo aur Add dabao: balance `₹900` hai aur trips abhi bhi 0 hain.
