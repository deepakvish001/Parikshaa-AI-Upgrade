Godown ki ek rack me slots `1` se `n` tak ek line me hain. Cartons product code ke hisaab se sorted rakhe hain. Ek code ke cartons saath saath hain, aur har code ke theek `k` cartons hain, sivaay **ek code ke jiske cartons kam hain** (par kam se kam ek hai). Codes positive hain aur rack me aage badhte hain; zaroori nahi ki lagaatar number hon.

Rack tumhe dikhti nahi. `ask(i)` call karo to slot `i` ka code milta hai. **Kam cartons wala code aur wo pehla slot batao jahan wo rakha hai.** Maan lo alag codes ki ginti `g` hai, yaani `n / k` upar ki taraf round kiya hua. `ask` ko zyada se zyada `2 * ceil(log2(g)) + 1` baar call kar sakte ho; ek call bhi zyada hui to program `Too many questions` print karke ruk jaata hai.

Function `shortRun(n, k)` likho (Python aur C me: `short_run`) jo code aur uska pehla slot lautaye.
