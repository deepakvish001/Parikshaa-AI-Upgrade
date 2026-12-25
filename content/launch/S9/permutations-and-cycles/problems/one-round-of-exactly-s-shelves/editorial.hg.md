## Samasya

**Wo sabse kam tag swaps batao jinse theek `s` shelves ka round bane.**

```text
Input           Output
7 5             1
2 3 1 5 4 7 6
```

Rounds 3, 2 aur 2 hain. Do sabse bade theek 5 banate hain, to ek jod kaafi hai.

## Samasya samjho

- `p[i]` shelf `i` ka tag hai, aur tags shelves ko rounds me baant dete hain.
- Do tags ka swap do rounds jodta hai ya ek ko kaatta hai.
- Sirf ek round me theek `s` shelves chahiye.

> **Note:** Sahi tag jodi chunkar cut se koi bhi do size bana sakte ho.

## Hal tak pahuncho

### Example 1: jab sabse bade rounds gumraah karte hain

Rounds me 5, 4 aur 3 shelves hain aur `s = 7`. Do sabse bade 9 dete hain, to do rounds chahiye. 4 aur 3 bhi do rounds hain aur theek 7 dete hain: ek swap. `s = 8` ho to 5 aur 3 theek hain, phir bhi ek swap.

**Kyun ye example?** Sabse bade rounds aage nikal jaate hain, par usi ginti ki doosri jodi theek baithti hai.

### Brute force

Saare swap silsile level by level try karo. Tags ke `n!` arrangements hain, 8 shelves ke baad bahut zyada.

### Optimal

Round lengths bade se chhote sort karo aur `m` wo ginti lo jo `s` tak pahunchne ko chahiye. Unhe jodne me `m - 1` swaps lagte hain, aur aage nikalne par ek cut, to `m` hamesha kaafi hai. `w` swaps ke baad ek round me zyada se zyada `w + 1` purane rounds ke hisse ho sakte hain, to `m - 1` se kam swaps kabhi kaam nahi karte. Theek `m - 1` swaps me sab jod hone chahiye, yaani `m` poore rounds ka sum theek `s`. To check karo ki kya zyada se zyada `m` rounds se `s` banta hai. `least[v]` rakho: sum `v` wale sabse kam rounds. Barabar lengths ko 1, 2, 4 ke packs me baanto, to sirf kuch sau items bachte hain.

## Code likho

Input padho, `fewestSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-round-of-exactly-s-shelves-run]]

Time complexity O(n · sqrt(n) · log n) hai aur extra space O(n) hai.

Aam galti: sirf ye dekhna ki `m` sabse bade rounds `s` banate hain ya nahi, ya `m` se zyada rounds wale set se swap bachana.

**Pehle gino ki swaps kitne purane rounds chhoo sakte hain, phir poocho bound kab tight hai.**
