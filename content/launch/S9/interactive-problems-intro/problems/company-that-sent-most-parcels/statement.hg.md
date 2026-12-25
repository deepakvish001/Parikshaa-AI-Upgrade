Ek truck tumhare godown me parcels `1` se `n` tak laaya. Har parcel kisi sender ka hai, par labels code me hain aur tum padh nahi sakte. Ek scanner sirf milaa sakta hai: `ask(i, j)` `1` lautata hai agar parcels `i` aur `j` (do alag parcels) ka sender same hai, aur `0` agar nahi.

**Pata karo ki kya kisi ek sender ne aadhe se zyada parcels bheje hain.** Haan ho to us sender ka sabse chhota parcel number aur uske parcels ki ginti lautao. Nahi ho to `0 0` lautao.

`ask` ko zyada se zyada `2 * (n - 1)` baar call kar sakte ho. Ek aur call par `Too many questions` print hota hai aur program ruk jaata hai.

Function `bigSender(n)` likho (Python aur C me: `big_sender`).
