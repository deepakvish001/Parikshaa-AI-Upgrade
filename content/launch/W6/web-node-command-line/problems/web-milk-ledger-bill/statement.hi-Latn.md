Ek ghar har subah ka doodh ledger me likhta hai, ek din ki ek line: tareekh, phir litre. Mahine ke end me kisi ko sab jodna padta hai. **`milk.js` poora karo** taaki ledger khud jod le.

```
node milk.js ledger.txt
```

bilkul yahi teen lines print karta hai. Ek litre **₹60.50** ka hai, aur rupaye me hamesha do decimal hote hain:

```
Days: 3
Litres: 6
To pay: ₹363.00
```

**`node milk.js` ke baad ke words**

- Pehle ledger ki file. Agar wo `-` hai, to ledger standard input se aata hai.
- Phir, user chahe to, `--out bill.json`: bill us file me JSON ban kar bhi likha jaata hai, `{"days": 3, "litres": 6, "rupees": 363}`.

**Ledger**

- Sahi line me `2026-11-04` jaisi tareekh, ek space, aur `2` ya `1.5` jaisa litre ka number hota hai. Khaali lines nahi ginte.
- Ek bhi line galat ho to **koi bill nahi**: standard output par kuch nahi, koi file nahi. Har galat line ka naam **standard error** par aata hai, `line 2: two litres` (file me uska number, 1 se ginti, aur uska text), aur exit code **2** hota hai.

**File padhi na ja sake:** standard error par ek line, `cannot read october.txt`, aur exit code **1**. Sahi bill exit code **0** se khatam hota hai.

Litre aur rupaye bilkul sahi hone chahiye: 0.1 aur 0.2 litre milkar 0.3 litre hote hain.
