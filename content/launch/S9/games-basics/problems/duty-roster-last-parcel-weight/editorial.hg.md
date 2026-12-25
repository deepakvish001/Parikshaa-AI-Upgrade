## Samasya

**Har target ke liye roster ke kam se kam badlav batao jo aakhri parcel ko kam se kam target wazan ka bana de.**

```text
Input            Output
5 4              0 1 3 -1
40 10 30 50 20
HLLL
10 30 50 60
```

Sorted weights 10 20 30 40 50 hain aur ek H hai, to 20 bachta hai. Target 30 se halke do parcels hain, to ek aur H chahiye.

## Samasya samjho

- Roster tay karta hai ki har step par kaun hatata hai.
- Badlav sirf `L` ko `H` banata hai, to `n - 1` se zyada H kabhi nahi ho sakte.
- Sabse bade weight se upar ka target namumkin hai.

> **Note:** Lagta hai game me sets par search chahiye. Ek threshold wo sab hata deta hai.

## Hal tak pahuncho

### Example 1: ek target, do tarah ke parcels

Weights 2, 9, 9, 4 aur target 9 lo. Do parcels halke hain. Roster LLH me H ko ek step aur L ko do milte hain: L dono baar 9 bhejta hai aur sirf ek halka jaata hai. Ek badlav se H ke do step ho jaate hain, jo dono halke hata dete hain.

**Kyun ye example?** Isse dikhta hai ki har H step ek halka parcel hatata hai, chahe wo roster me kahin bhi ho.

### Brute force

Har badle roster ke liye bache parcels ke set par minimax khelo. Ye exponential hai aur lagbhag 20 parcels par hi ruk jaata hai.

### Optimal

Parcel ko bhaari kaho agar wazan kam se kam `W` ho. H hamesha halka hatata hai aur L bhaari, aur dono isse behtar nahi kar sakte. To aakhri parcel tabhi bhaari hai jab H letters ki ginti halke parcels se kam na ho, kram koi bhi ho. Weights ek baar sort karo, halke binary search se gino, H ki ginti ghatao aur zero se neeche mat jao.

## Code likho

Input padho, `flipsNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:duty-roster-last-parcel-weight-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: maan lena ki dono baari-baari khelte hain, ya target ke barabar wale ko halka ginna.

**Jab sirf threshold matter karta hai, to chaalon ka kram aksar matter nahi karta.**
