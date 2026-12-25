## Samasya

**`k` volunteers chuno aur unhe order do taaki total sabse bada ho.**

```text
Input    Output
4 2      220
100 0
90 5
80 40
120 70
```

Volunteer 4 pehle jaata hai aur 120 deta hai. Volunteer 1 doosra jaata hai aur 100 deta hai, kyunki b = 0 hai. Total 220 hai.

## Samasya samjho

- `t` is wale se pehle chune donors ki ginti hai.
- Theek `k` ko dena hai.
- Negative value jaisi hai waisi judti hai.

> **Note:** Order aur choice do alag sawaal hain. Pehle order suljhao.

## Hal tak pahuncho

### Example 1: badi values ek jaal hain

k = 2 aur (50, 0), (60, 40), (61, 45) lo. 61 pehle aur 60 doosra ho to 61 + 20 = 81. 61 pehle aur 50 doosra ho to 111.

**Kyun ye example?** Chhote a par bina loss wala volunteer late jagah par zyada kaam ka hai.

### Brute force

Saari choices aur orders try karo. n!/(n-k)! orders hain, bahut zyada.

### Optimal

Do padosi x phir y ko swap karne se total x ke b minus y ke b jitna badalta hai. To bada b pehle aana chahiye. b se sort karo, bada pehle. Phir har chuna set yahi order rakhta hai, aur jab t pehle liye ja chuke hon to naya insaan a - b times t deta hai. Sorted list par best[t] table ise n times k steps me hal karti hai.

## Code likho

Input padho, `mostBlood` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:blood-camp-fading-donations-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: pehle a se chunna, ya har turn par greedy se lena.

**Exchange argument order tay karta hai, dynamic programming choice karta hai.**
