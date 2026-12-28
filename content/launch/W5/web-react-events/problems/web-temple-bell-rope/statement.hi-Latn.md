Pahadi mandir ke darwaze par do ghantiyan latki hain, aur ek board ginta hai ki wo kitni baar baji. Ghantiyan aur unki rassi bani hui hain, par kheenchne par kuch nahi hota. **`bell-rope.jsx` me component `BellRope` se uski ghanti bajwao.** Baaki files fixed hain.

`BellRope` ko do props milte hain:

- `bell` ghanti ka naam hai, jaise `big bell`.
- `onRing` ek function hai. Use ek baar call karo to ye ghanti ek baar bajti hai. Phir board apne number me 1 jodta hai aur ghanti ka naam dikhata hai.

Page ko ye karna hai:

- **Kisi bhi click se pehle** board par `Rings today: 0` aur `No bell has rung yet` likha hai.
- Button par **ek click** matlab us ghanti ki **ek ring**, har baar.
- Har ghanti ka asli button rehta hai, jis par `Ring the big bell` likha hai, apne naam ke saath. Enter aur Space se bhi ghanti bajti hai.

Neeche ka button `Evening bells` taiyaar hai. Wo chhoti ghanti ki jagah `aarti bell` latkata hai. Sirf is badlav se koi ghanti nahi bajti.

**Example.** `Ring the small bell` par click karo: board par `Rings today: 1` aur `Last: small bell` aata hai.
