Ek chhote sheher ki saree ki dukaan apne posters par links chhapti hai. Painter chahta hai ki har link apne hisson mein kat jaaye, taaki wo har hisse ko alag rang de sake.

Link ka roop ye hai. Square brackets wale hisse gayab ho sakte hain:

`scheme://host[path][?query][#fragment]`

- **Scheme** `://` se pehle ka text hai.
- **Host** `://` ke theek baad aata hai. Wo pehle `/`, `?` ya `#` se pehle khatam hota hai, ya link ke ant par.
- **Path** host ke baad aata hai aur `/` se shuru hota hai. Wo query ya fragment se pehle khatam hota hai, ya link ke ant par.
- **Fragment** link ke pehle `#` ke baad ka sab kuch hai.
- **Query** us pehle `?` ke baad ka sab kuch hai jo fragment se pehle ho. Wo `#` se pehle khatam hoti hai, ya link ke ant par.

`://`, `?` aur `#` ke nishaan kisi hisse mein nahi aate. Path ke shuru ka `/` path ka hi hai. Query ya fragment ke andar `/`, `?` aur `:` aam letters hain.

**`fiveParts(address)` likho.** Wo paanch texts ka array return karta hai: scheme, host, path, query, fragment. Jo hissa gayab ya khaali ho, uski jagah text `-` aata hai.

Link ko sirf kaato, usme kuch badlo mat. `new URL(...)` jaisa taiyaar tool gayab path ke liye `/` likhta hai; yahan gayab path `-` hai. Asli links mein user name ya port number bhi ho sakta hai; hamare links mein dono nahi hain. Function ke aas paas ka program links padhta hai aur hisse print karta hai.
