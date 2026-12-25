Ground par `n` athletes intezaar kar rahe hain. Athlete `i` ne sprint me `x[i]` points aur long jump me `y[i]` points banaye.

Jab tak ground par koi hai, selector ye dohrata hai: wahan bache athletes me se ek ko chunta hai, sabko barabar chance, aur use trial ke liye bulaata hai. Phir **bulaya gaya athlete ghar chala jaata hai, aur saath me har wo athlete bhi jiske sprint points usse zyada nahi aur jump points bhi usse zyada nahi.**

**Trial ke liye bulaaye jaane wale athletes ki expected ginti batao.** Jawab ek fraction `P/Q` hai. `P · Q^(-1)` modulo `998244353` print karo.

Function `expectedCalls(n, x, y)` likho (Python aur C me: `expected_calls`).
