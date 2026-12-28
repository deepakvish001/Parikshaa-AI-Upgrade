Water office dheere jawab deta hai, aur kabhi-kabhi deta hi nahi. Abhi page kisi ke poochhne se pehle hi keh deta hai ki koi supply nahi hai. **`ward-timings.tsx` badlo**: `getTimings(ward)` se poochho aur wahi dikhao jo us waqt sach hai. Baaki files fixed hain.

Kisi bhi waqt panel me in chaar me se **theek ek** cheez hoti hai:

- **Abhi jawab nahi aaya:** `role="status"` wala element, jisme `Asking the water office…` likha hai
- **Promise fail hua:** `role="alert"` wala element, jisme `Could not get the timings.` likha hai
- **Jawab khaali list hai:** class `empty` wala element, jisme `No supply is planned in this ward today.` likha hai
- **Jawab me rows hain:** `<SupplyList rows={rows} />`, ye list tumhare liye taiyaar hai.

Page har ward ke liye tumhare component ko alag `key` deta hai. Isliye har ward nayi shuruaat hai: pichhle ward ko tumhe kabhi saaf nahi karna padta.

Waiting text aaram se dekhna ho to panel ke neeche Practice line me **Hold the answers** tick karo aur koi ward chuno. **Let them through** jawab aage bhej deta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Ward 4 pehle waiting text dikhata hai, phir teen rows. Ward 9 ant me `empty` text dikhata hai. Ward 12 ant me `alert` dikhata hai, aur panel me aur kuch nahi hota.
