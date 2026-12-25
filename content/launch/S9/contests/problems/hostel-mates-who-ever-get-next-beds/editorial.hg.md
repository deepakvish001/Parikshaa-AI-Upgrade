## Samasya

**Un pairs ko gino jo kisi raat neighbouring beds me hote hain.**

```text
Input       Output
5           9
3 4 1 5 2
```

Chart `3 4 1 5 2` me beds 1 aur 3 ek cycle hain, aur beds 2, 4, 5 doosra. Lengths 2 aur 3 me koi common factor nahi, to saare 6 mixed pairs milte hain, aur lambe cycle ke andar ke 3 pairs bhi.

## Samasya samjho

- `p[i]` aaj bed `i` wale wrestler ka kal ka bed hai.
- Wrestler ko pehli raat ke bed se naam de sakte hain.
- Raatein simulate karne ke liye bahut zyada ho sakti hain, par pairs zyada se zyada `n(n-1)/2` hain, jiske liye 64 bits chahiye.

> **Note:** Har raat `n-1` neighbour pairs hote hain, aur har ek koi adjacent beds ka pair hi hai jo time ke saath chala hai. To bas un `n-1` pairs ki history chahiye.

## Hal tak pahuncho

### Example 1: length 4 aur 6 ke do cycles

Wrestler `u` ko length 4 ke cycle me step 0 par aur `v` ko length 6 ke cycle me step 1 par maano. `t` raaton ke baad steps `t mod 4` aur `(1+t) mod 6` hain. Unka difference modulo 2 hamesha 1 rehta hai. Ye pair `lcm(4, 6) = 12` pairs se guzarta hai, 24 ke aadhe.

**Kyun ye example?** Lengths me common factor hai, to dono cycles ka har pair nahi milta, aur do classes banti hain.

### Brute force

Start wapas aane tak raatein simulate karo. Isme saari cycle lengths ke lcm jitni raatein lagti hain, jo 2, 3, 5, 7, 11 jaisi lengths par hi bahut badi ho jaati hai.

### Optimal

`p` ke cycles nikalo, har bed ka apne cycle me step bhi. Beds `x` aur `x+1` ke liye: agar wo lengths `a` aur `b` wale alag cycles me hain, to class dono cycles aur step difference modulo `g = gcd(a, b)` se tay hoti hai, aur usme `a/g·b` pairs hain. Length `L` ke ek cycle me difference `d` aur `L-d` ek hi unordered pairs hain, to chhota rakho. Class me `L` pairs hain, par `d = L/2` ho to `L/2`. Har alag class ek baar jodo.

## Code likho

Input padho, `neighbourPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-mates-who-ever-get-next-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `d` aur `L-d` ko do classes ginna, ya aadhe wali class ko poori length dena.

**Jab do cheezein cycles me saath chalti hain, to unke steps ka difference modulo gcd kabhi nahi badalta.**
