Ek rangoli artist ke paas `n` stencils ek line me hain. Stencil `i` ka pattern har `a_i` dots ke baad dohrata hai.

Ek order ke liye wo stencils `l, l+1, ..., r` ko dots ke ek gol ring par saath use karta hai. Wo **sabse chhota ring** leta hai jis par in sab patterns ke poore poore chakkar aate hain: uski length `M = lcm(a_l, ..., a_r)` hai.

Phir wo ring ko barabar arcs me kaatna chahta hai, har arc me dots ki poori ginti ho. Arc length chunne ke tareeke **`M` ke divisors** jitne hain.

**`q` orders me se har ek ke liye ye ginti batao.** Ye bahut badi ho sakti hai, to modulo `1000000007` print karo.

Function `ringWays(n, a, q, l, r)` likho (Python aur C me: `ring_ways`) jo `q` jawab order me lautaye.
