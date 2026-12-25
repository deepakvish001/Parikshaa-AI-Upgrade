## Samasya

**1 se k tak ke n targets banao jinka total s ho aur koi do padosi barabar na hon, ya -1 bolo.**

```text
Input    Output
5 4 12   2 4 1 4 1
```

Sabse chhoti sheet 1 2 1 2 1 hai, total 7. Paanch points aur chahiye: dono 2 badhkar 4 hote hain, phir pehla 1 ek se badhta hai.

## Samasya samjho

- Padosi alag hone chahiye, to sab 1 nahi ho sakte. Sabse chhota total n plus n/2 (neeche round) hai.
- Har x ko k + 1 - x karne par padosi alag hi rehte hain aur total s se n(k+1) - s ban jaata hai.
- k = 1 ho to sirf ek raid wali sheet banti hai.

> **Note:** Mirror se sabse bada total bhi milta hai: n(k+1) minus sabse chhota total.

## Hal tak pahuncho

### Example 1: sheet ko dheere-dheere badhana

n = 4, k = 3, s = 8 lo. 1 2 1 2 se shuru karo, total 6. Doosri aur chauthi raid ko 3 karo: total 8, sheet 1 3 1 3.

**Kyun ye example?** Badhayi gayi jagahen kabhi aas-paas nahi hoti, to padosi alag rehte hain.

### Brute force

Har jagah har target backtracking se aazmao. 50000 raids ke liye sheets bahut zyada hain.

### Optimal

1 2 1 2 se shuru karo. Pehle 2 waali jagah k tak badhao; unke padosi 1 hain. Phir 1 waali jagah k - 1 tak badhao; ab unke padosi k hain. Sabse chhote se kam se kam beech tak ka har total raaste me aata hai. Beech se upar ke total ke liye n(k+1) - s banao aur mirror karo.

## Code likho

Input padho, `buildSheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:raid-points-no-repeat-total-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 1 waali jagah ko bhi k tak badhana, jisse do k saath aa jaate hain.

**Sabse chhote roop se banao, aur doosre aadhe ke liye mirror lagao.**
