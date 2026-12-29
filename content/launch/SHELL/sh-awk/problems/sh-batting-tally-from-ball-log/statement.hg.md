**Function `tally` ki body likho** jo ball log se batting scorecard banaye.

Log ki har line ek ball hai: `batter,bowler,result`. Result bat se bane runs (`0` se `6`) hai, ya `W` jab batter us ball par out ho. `W` wali ball kheli hui ball ginti hai aur koi run nahi deti. Out hua batter dobara nahi aata.

Har batter ki ek row, us order mein jisme unhone **pehli ball kheli**, `printf "%-14s %3d %3d %6.2f %s\n"` se print karo: naam, runs, balls, strike rate (`runs * 100 / balls`) aur `out` ya `notout`.

Phir sabse zyada runs wale ke liye `top NAME RUNS` print karo. Score barabar ho to jo batter pehle aaya wo jeetta hai.
