**Class `TapLimiter` likho, jo token bucket se har client ki request allow ya reject kare.** Har client ki **tokens** ki balti hai jo lagataar bharti hai, aur har request kuch tokens leti hai.

- `new TapLimiter(b, r, s)`: balti mein zyada se zyada `b` tokens aate hain, aur har `s` seconds mein `r` tokens usme aate hain, **barabar raftaar se**: `r = 2` aur `s = 8` ho to har second ek chauthai token. Token ke hisse bhi poore poore gine jaate hain; kuch bhi round nahi hota.
- `ask(time, client, cost)` ek request hai, second `time` par. Ye ek string return karta hai:
  - `never` jab `cost` `b` se zyada ho. Bhari balti bhi itna nahi de sakti.
  - `ok` jab client ki balti mein abhi kam se kam `cost` tokens hain. Tokens nikaal liye jaate hain.
  - `429 w` warna. `429` "too many requests" ka HTTP status hai, aur `w` wo hai jo server `Retry-After` header mein likhega: sabse chhoti poore seconds ki ginti jiske baad yahi request allow hogi, agar client tab tak kuch aur na maange.

Sirf `ok` tokens nikaalta hai. Har client ki apni balti hai, jo client ki pehli request par bhari hoti hai. Time kabhi kam nahi hota, aur ek hi second mein kai requests aa sakti hain.

Class ke aas paas ka program har case ke liye ek `TapLimiter` banata hai aur har request ke liye `ask` call karta hai.
