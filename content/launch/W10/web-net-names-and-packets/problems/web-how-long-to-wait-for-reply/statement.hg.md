Tum ek pahadi gaon mein chitthiyan bhejte ho aur jawab ka intezaar karte ho. Kitni der baad kaho ki "chitthi kho gayi" aur dobara likho? Kam ruke to chitthiyan barbaad, zyada ruke to din barbaad. **TCP** sender ko har packet ke saath yahi chinta hai. Wo intezaar ka time jawabon se seekhta hai.

Timer teen numbers rakhta hai, milliseconds mein:

- `srtt`: jawab ka smooth kiya hua time,
- `rttvar`: jawab ke time uske aas paas kitna jhoolte hain,
- `rto`: abhi jawab ka kitna intezaar karna hai. Ye `1000` se shuru hota hai.

Events teen tarah ke hain.

**`once R`**: jo packet sirf ek baar bheja gaya tha uska jawab `R` milliseconds baad aaya. Timer isse seekhta hai.

- Ye event pehli baar aaye: `srtt = R` aur `rttvar = R / 2`.
- Uske baad har baar, isi kram mein: pehle `rttvar = 3/4 · rttvar + 1/4 · |srtt − R|`, jahan `srtt` abhi purana wala hai, phir `srtt = 7/8 · srtt + 1/8 · R`.
- Phir `rto = srtt + 4 · rttvar`. Ye `1000` se kam ho to `rto` `1000` ho jaata hai; `60000` se zyada ho to `60000`.

**`again R`**: jo packet ek se zyada baar bheja gaya tha uska jawab aaya. Koi nahi bata sakta ki jawab kis copy ka hai, isliye kuch nahi badalta.

**`timeout`**: jawab time par nahi aaya. `rto` double hota hai, par `60000` se upar kabhi nahi jaata. `srtt` aur `rttvar` waise hi rehte hain.

**Class `WaitTimer` likho.** Usme `reply(ms, sentAgain)` hai, jahan `again` ke liye `sentAgain` `true` hota hai, phir `timeout()`, aur `wait()`, jo abhi ka `rto` return karta hai. Kuch bhi round mat karo.

Do baatein humne chhodi hain: sender ki ghadi kitni baareek chalti hai, aur connection kholne ka ek khaas rule. Class ke aas paas ka program events chalata hai aur har ek ke baad `wait()` print karta hai.
