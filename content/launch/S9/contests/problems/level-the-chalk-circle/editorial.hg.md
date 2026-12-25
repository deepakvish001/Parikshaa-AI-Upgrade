## Samasya

**Kam se kam naye tukde batao jinse moves karke saari ginti barabar ho sake.**

```text
Input     Output
4         0
3 0 1 0
```

Total 4 hai, to har defender ko 1 par khatam karna hai. Farkon ka weighted sum 2 - 2 + 0 - 4 = -4 hai, jo mod 4 me 0 hai, to koi tukda nahi chahiye.

## Samasya samjho

- Moves total nahi badaltin, to total n ka multiple hona chahiye.
- Defender i ki move weighted sum ko (i-1) + (i+1) - 2i = 0 se badalti hai, aur sire par n ke multiple se.
- Naye tukde total aur weighted sum dono badalte hain.

> **Note:** Ulti move ki zaroorat nahi: baaki sab ek-ek move karein to wahi asar hota hai.

## Hal tak pahuncho

### Example 1: sahi total kaafi nahi

3 defenders lo jinke paas 2 1 0 hain. Sabko 1 chahiye. Farkon ka weighted sum 1·1 + 2·0 + 3·(-1) = -2 hai, mod 3 me 0 nahi. To naye tukde chahiye, aur wo 3 ke multiple me honge: jawab 3.

**Kyun ye example?** Isse doosri shart dikhti hai, jo total se pata nahi chalti.

### Brute force

0, 1, 2, ... tukde har tarah se baantkar har ghera jaancho. Tareeke turant bahut badh jaate hain.

### Optimal

Total n ka multiple nahi hai to k = n - total mod n tukde daalo; kam se kam ek tukda ho to jagah aisi chun sakte hain ki weighted sum sahi ho, to jawab k. Warna weighted sum dekho. 0 hai to jawab 0. Nahi to agla chalne wala total n bada hai, aur n tukde koi bhi remainder theek kar dete hain.

## Code likho

Input padho, `fewestAdded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:level-the-chalk-circle-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf ye dekhna ki total n se divide hota hai.

**Moves ho to aisi quantity dhoondo jo kabhi nahi badalti, positions ko weight banakar.**
