## Samasya

**Kya licence is host aur din ke liye sahi hai, aur trusted office tak sabse chhote raaste mein kitne papers lagte hain?**

```text
Input                                            Output
3                                                ok 3
chai.bazaar.example 50                           wrong name
1 90 Town *.bazaar.example                       wrong date
3
Town North 1 40 yes -
Town South 20 90 yes -
South Root 1 60 yes 1
Root
a.chai.bazaar.example 50
1 90 Root *.bazaar.example chai.bazaar.example
0
Root
chai.bazaar.example 91
1 90 Root Chai.Bazaar.example
0
Root
```

Case 1 mein `Town` ke do papers hain. `North` wala day 40 par khatam hua, isliye raasta `South` se jaata hai, aur licence, `Town`, `South` milkar 3 hain. Case 2 naam se fail hota hai, case 3 date se.

## Samasya samjho

- Trusted office gina nahi jaata aur use paper nahi chahiye.
- Limit neeche ki taraf dekhti hai, licence tak, upar nahi.
- Ek office kai papers mein ho sakta hai.

> **Note:** Browser mein address ke paas wale sign par click karke certificate kholo: naam, dates aur chain dikhte hain. Rules RFC 5280 (chains) aur RFC 9525 (naam) mein hain. Asli check har sign aur kai aur fields bhi dekhta hai.

## Hal tak pahuncho

### Example 1: mele ka ek stall

Licence par `A` ka sign hai. Papers: `A` par `B`, `B` par `M`, `A` par `M`, aur `M` par `Root`, limit 1. Round 0 mein `A` hai; uske papers `B` aur `M` tak jaate hain. Round 1: `M` ke neeche ek paper hai, chalta hai, aur `Root` tak jaata hai. Round 2 mein `Root` hai: lambai 3.

**Kyun ye example?** `B` se hokar `M` ke neeche do papers hote aur limit toot jaati.

### Brute force

Har chain aazmao. Har level par do offices aur dono ke do papers hon, to 40 levels mein karib 2^40 chains hain.

### Optimal

Offices points hain, kaam ke papers upar jaane wale arrows. Signer se rounds mein chalo. Round `d` mein wo offices hain jo `d` papers se mile. Office sirf apne pehle round mein rakha jaata hai: neeche kam papers har wo limit rakhte hain jo zyada papers rakhte. Jis pehle round mein trusted office ho wahi `d + 1` deta hai.

## Code likho

Input padho, `checkShop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Pehle gehra jaana aur offices ko visited mark karna. Lamba raasta pehle pahunch sakta hai, aur phir limit fail hoti hai jabki chhota raasta maujood hai.

**Rounds mein chadho, aur jo pehla trusted office mile wahi sabse paas ka hai.**
