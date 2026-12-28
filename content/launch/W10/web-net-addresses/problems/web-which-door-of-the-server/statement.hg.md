Ek housing society mein kai buildings hain, aur har building mein number wale darwaze hain. Guard apne register mein likhta hai ki har visitor ne kaunsa darwaza khatkhataya. Internet par server bhi kuch aise hi chalta hai: **host** building hai aur **port** darwaze ka number.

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

**`gateRegister(addresses)` likho.** Wo object `{ ports, doors }` return karta hai: `ports` array mein har address ka port hai, usi kram mein, aur `doors` batata hai ki kitne alag darwaze khatkhataye gaye.

Function ke aas paas ka program addresses padhta hai aur result print karta hai. Agar `new URL(...)` use karo: jab port scheme ka apna ho, to uska `port` khaali text hota hai.
