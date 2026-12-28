## Key kis cheez se banti hai

`"use cache"` function ka result ek key ke neeche rakhta hai. Key do cheezon se banti hai: ye kaunsa function hai, aur **uske saare arguments**, component ke props aur bahar ke wo variables bhi jo wo use karta hai. Wahi key ho to function chale bina wahi jawab milta hai. Nayi key ho to function chalta hai.

Isliye har argument cache ko baant deta hai. Sirf town ho to do towns ke do jawab hain. Naam bhi ho to har visitor ka alag jawab hai, aur cache shaayad hi kabhi kaam aata hai: ye aaj wala page hi hai, bas zyada memory ke saath. Function argument ko use karta hai ya nahi, isse farak nahi padta. Wo gina jaata hai kyunki use diya gaya.

## Andar dene se pehle teen sawaal

1. **Kya jawab uspar depend karta hai?** Naam se stock nahi badalta. Wo page me rehta hai.
2. **Kya ye baad me ho sakta hai?** Order ho sakta hai. `toSorted` usi jawab se is visit ke liye nayi list deta hai.
3. **Kya wahi cheez kai tareekon se likhi ja sakti hai?** `nashik` aur `Nashik` alag texts hain, isliye alag keys hain. Pehle town ko ek hi tareeke se likho.

## Function kyun, page kyun nahi

Search text tabhi hota hai jab koi aata hai. `"use cache"` wala function `searchParams` nahi padh sakta: use visitor ka intezaar karna padta. Isliye bahar wala hissa unhe padhta hai aur wahi ek value andar deta hai jo maayne rakhti hai. `cacheLife("minutes")` se jawab lagbhag ek minute tak chalta hai, phir naya laaya jaata hai.

[[code-tabs]]
