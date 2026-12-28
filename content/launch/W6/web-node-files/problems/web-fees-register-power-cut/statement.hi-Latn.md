Meera Nair Sarayu hostel ki har fee ek register me likhti hain, `office/fees.json`. Ek shaam bijli gayi, aur uske saath aadha register bhi. **`register.js` me `addFee(fee)` ko badlo**, taaki aisa ho hi na sake. Bijli ho to kuch nahi badalta:

```
node fees.js c03 1800
Saved: c03 ₹1800
Payments: 3, together ₹10800
In the folder: fees.json
```

**Disk.** Read-only `disk.js` hi folder `office` tak tumhara akela raasta hai. Wo naam leta hai, path nahi, aur har call return hote hi poora ho chuka hota hai:

| Call | Is step me bijli gayi to kya bachta hai |
|---|---|
| `write(name, text)` | text ka pehla aadha hissa, us sab ki jagah jo wahan tha |
| `rename(from, to)` | sab jaisa tha waisa; poora ho to `from` ko ek hi baar me `to` ki jagah rakh deta hai |
| `remove(name)` | sab jaisa tha waisa |

`read(name)` aur `names()` kuch nahi badalte aur step nahi gine jaate.

**Try karne ke liye:** `node fees.js c03 1800 cut 2` me doosre step par bijli jaati hai, standard error par `Power cut` aata hai aur exit code 1 hota hai. Jis run me steps kam hon wo theek se khatam hota hai.

**Rules**

- **Koi bhi step ruke**, `fees.json` wahan hai, poori hai, aur usme run se pehle ke saare payments hain.
- Jo run step 1 ya 2 me ruka, uska naya payment nahi ginta. Meera Nair use phir se likhti hain.
- Agla run chalta hai, bijli jaane se jo bhi bacha ho, aur uske baad folder me sirf `fees.json` hoti hai.
