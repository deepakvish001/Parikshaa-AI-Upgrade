## Samasya

**Sabse bada wazan batao jo do courier le jaate hain jab Bittu Aman se theek `d` gram zyada uthata hai.**

```text
Input       Output
4 3         17
10 4 3 30
```

Parcels 10, 4, 3, 30 aur farak 3 me Bittu 10 leta hai aur Aman 4 aur 3, total 17. 30 ruk jaata hai.

## Samasya samjho

- Parcel dukaan me ruk sakta hai, isliye har parcel ke teen choices hain.
- Farak Bittu minus Aman hai, aur kise kya milega usme direction matter karti hai.
- `-1` ka matlab hai ki koi bhi choice niyam nahi maanti.

> **Note:** Wazan bahut bade hain, isliye farak se index wali table nahi banti.

## Hal tak pahuncho

### Example 1: har taraf do parcels

Parcels 6, 2, 5, 1 aur `d = 2` lo. Pehla aadha 6, 2 -8, -6, -4, -2, 0, 2, 4, 6 aur 8 jaise farak bana sakta hai. Doosra aadha 5, 1 -6, -5, -4, -1, 0, 1, 4, 5 aur 6 bana sakta hai. Left farak 6 aur right farak -4 se 2 milta hai: Bittu ke paas 6 aur 1, Aman ke paas 5, total 12. Left -4 aur right 6 se bhi 2 milta hai: Bittu ke paas 2, 5 aur 1, Aman ke paas 6, total 14. Sab kuch chala gaya.

**Kyun ye example?** Isse dikhta hai ki ek aadha `d` se bahut aage ja sakta hai, aur doosra aadha use wapas le aata hai.

### Brute force

Har parcel ke teeno choices try karo. 24 parcels me karib 282 billion tareeke hain.

### Optimal

Parcels ko 12-12 ke do aadhon me baanto. Ek aadhe ke 531441 tareeke hain. Har tareeke ke sirf do number matter karte hain: farak aur total. Same farak ke liye sirf sabse bada total kaam aa sakta hai. Left farak `x` ko right farak `d - x` se jodna hai, to use dhoondo aur dono totals jodo.

## Code likho

Input padho, `heaviestShare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-couriers-fixed-weight-gap-run]]

Time complexity O(3^(n/2) · log) hai aur extra space O(3^(n/2)) hai.

Aam galti: Kisi farak ka pehla total rakh lena, ya `d` se bade farak wale half states kaat dena.

**Wo key chuno jis par dono aadhon ko sehmat hona hai, aur har key ke liye sirf best value rakho.**
