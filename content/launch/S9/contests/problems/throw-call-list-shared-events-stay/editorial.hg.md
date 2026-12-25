## Samasya

**Codes ki sabse chhoti line batao jab sirf bina common event wale padosi swap ho sakte hain.**

```text
Input     Output
4         1 6 2 8
6 1 2 8
```

Line `6 1 2 8` me code 1 sabse aage aa sakta hai. Code 2 aur code 6 dono event 1 me hain, to wo 6 ke peeche hi rehta hai.

## Samasya samjho

- Ek swap sirf ek jode ka order badalta hai, aur us jode ka koi event common nahi hota.
- Isliye common event wale do athletes apna order hamesha rakhte hain.
- Jo bhi order in saare jodon ko sahi rakhe, wo padosi swaps se ban sakta hai.

> **Note:** Ab kaam hai sabse chhota order chunna jisme kuch jode apni jagah par rahein.

## Hal tak pahuncho

### Example 1: upar wale event se ruka hua code

Codes `6 1 4` lo. Code 6 aur 4 dono event 2 me hain, to 4, 6 ka wait karta hai. Code 1 aur 6 me kuch common nahi. Shuru me 6 aur 1 free hain, to 1 bulaya jaata hai. Phir 6, jisse 4 free hota hai. Jawab `1 6 4` hai.

**Kyun ye example?** 6 aur 4 ke sabse chhote events alag hain, phir bhi wo ek doosre ko paar nahi kar sakte. Har common bit maayne rakhta hai.

### Brute force

Har allowed swap karo aur har line yaad rakho. Lines ki ginti n factorial jaisi badh sakti hai, to ye sirf bahut chhoti line par chalta hai.

### Optimal

Common event wale har jode ko jodna bahut zyada links hain. Ek event ke andar athletes ek chain banate hain, aur har ek ko us event ke agle se jodna kaafi hai. To har athlete ke zyada se zyada 20 links hain. Ab topological order lo: jinke links poore ho chuke unhe code ke hisaab se min-heap me rakho, sabse chhota bulao, aur uske baad wale free karo. Pehla code sabse chhota milta hai, aur har agli jagah par bhi yahi hota hai.

## Code likho

Input padho, `smallestOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:throw-call-list-shared-events-run]]

Time complexity O(20 · n log n) hai aur extra space O(20 · n) hai.

Aam galti: aapas me free athletes ke tukde sort karna. Ek chhota code ek tukde se bahut aage tak ja sakta hai.

**Jab kuch jodon ka order fix ho, to thode links banao jinse sab nikal aayein, phir har baar sabse chhota free item lo.**
