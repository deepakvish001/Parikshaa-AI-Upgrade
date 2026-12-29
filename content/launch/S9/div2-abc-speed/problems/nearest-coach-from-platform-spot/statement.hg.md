Ek number line par `n` coaches hain, number `1` se `n`. Har coach `L` lamba hai, aur do padosi coaches ke beech `g` ka gap hai.

Coach `1` position `s` se shuru hota hai. Yaani coach `i` position `s + (i - 1) * (L + g)` se `s + (i - 1) * (L + g) + L` tak ki har jagah cover karta hai, dono sire shaamil.

Tum position `x` par khade ho. Kisi coach tak ki distance wo hai jitna chal kar tum uski kisi position tak pahuncho. Agar pehle se wahan ho to distance `0` hai.

**Sabse paas wala coach aur us tak ki distance batao.** Agar do coaches barabar paas hon, to chhote number wala lo.

Function `nearestCoach(n, L, g, s, x)` likho (Python aur C me: `nearest_coach`) jo coach aur distance lautaye.
