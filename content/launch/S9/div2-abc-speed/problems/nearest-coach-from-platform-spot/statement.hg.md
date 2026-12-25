Ek train platform par khadi hai. Platform ko ek number line samjho, centimetre me. Train me `n` coaches hain, number `1` se `n`. Har coach `L` lamba hai, aur do padosi coaches ke beech `g` ka gap hai.

Coach `1` position `s` se shuru hota hai. Yaani coach `i` position `s + (i - 1) * (L + g)` se `s + (i - 1) * (L + g) + L` tak ki har jagah cover karta hai, dono sire shaamil.

Meena position `x` par khadi hai. Kisi coach tak uski distance wo hai jitna chal kar wo us coach ki kisi position tak pahunche. Agar wo pehle se wahan hai to distance `0` hai.

**Meena ke sabse paas wala coach aur us tak ki distance batao.** Agar do coaches barabar paas hon, to chhote number wala lo.

Function `nearestCoach(n, L, g, s, x)` likho (Python aur C me: `nearest_coach`) jo coach aur distance lautaye.
