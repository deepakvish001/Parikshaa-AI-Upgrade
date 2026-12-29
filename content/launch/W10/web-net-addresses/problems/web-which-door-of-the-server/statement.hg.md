**`gateRegister(addresses)` likho: har web address ka port nikaalo aur gino ki kitne alag "darwaze" (host aur port saath me) use hue.**

Address aisa dikhta hai. Square brackets wale hisse gayab ho sakte hain:

`scheme://host[:port][rest]`

Host `://` ke baad ke pehle `:`, `/`, `?` ya `#` se pehle khatam hota hai, ya address ke ant par. Agar host ke turant baad `:` ho, to uske baad ke digits port hain. Rest `/`, `?` ya `#` se shuru hota hai; usme kuch bhi ho sakta hai, `:` bhi, aur usse port kabhi nahi badalta.

Jab port likha na ho, to scheme ka apna port hota hai:

| Scheme | Port |
|---|---|
| `http` | 80 |
| `https` | 443 |
| `ws` | 80 |
| `wss` | 443 |
| `ftp` | 21 |

Do addresses **ek hi darwaza** khatkhatate hain jab unke host ek jaise hon aur port bhi ek jaise hon. Host mein bade aur chhote letters ka matlab ek hi hai. Scheme khud darwaze ka hissa nahi hai.

Ye object `{ ports, doors }` return karta hai: `ports` array me har address ka port hai, usi kram me, aur `doors` batata hai ki kitne alag darwaze khatkhataye gaye.

Function ke aas paas ka program addresses padhta hai aur result print karta hai. Agar `new URL(...)` use karo: jab port scheme ka apna ho, to uska `port` khaali text hota hai.
