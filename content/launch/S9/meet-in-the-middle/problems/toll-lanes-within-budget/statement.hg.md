Tumhe `h` rows aur `w` columns ka grid milta hai. Tum upar-left wale cell se shuru karke neeche-right wale cell tak jaate ho. Har step me **ek cell right ya ek cell neeche** jaate ho.

Har cell par toll `g[i][j]` hai, aur route ke har cell ka toll dena padta hai, pehle aur aakhri cell ka bhi. Poori trip ke liye zyada se zyada `B` de sakte ho.

**Wo routes gino jinka kul toll zyada se zyada `B` hai.** Do routes alag hain agar kam se kam ek cell alag ho.

Function `countRoutes(h, w, g, B)` likho (Python aur C me: `count_routes`) jo ye ginti lautaye.
