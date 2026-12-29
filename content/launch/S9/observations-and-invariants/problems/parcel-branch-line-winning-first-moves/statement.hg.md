`n` stations station `1` par rooted tree banate hain. Har doosre station `v` ka station `1` ki taraf ek **agla station** `p[v]` hai. Station `v` par `a[v]` parcels hain.

Do players baari baari chalte hain. Ek baari me player station `1` ke alawa koi parcels wala station `v` chunta hai, aur unme se **koi bhi ginti, kam se kam ek**, `p[v]` par bhejta hai. Station `1` ke parcels phir kabhi nahi hilte. Jo chaal nahi chal sakta wo haarta hai.

**Jeetne wali pehli chaalein gino.** Ek chaal ek jodi (station, bheje gaye parcels) hai. Wo jeetne wali hai agar use chalne ke baad bhi pehla player pakka jeet sakta hai, doosra kaise bhi khele. Agar pehla player jeet hi nahi sakta, to jawab `0` hai.

Function `winningMoves(n, p, a)` likho (Python aur C me: `winning_moves`) jo ye ginti lautaye.
