## Samasya

**Kam se kam L din wale saare blocks ko average se rank karke jagah k wala average batao.**

```text
Input     Output
4 2 2     5.333333
4 8 2 6
```

Kam se kam do din wale chhe blocks hain. Ranking 6 se shuru hoti hai aur phir 16 / 3, to k = 2 ka jawab 5.333333333 hai.

## Samasya samjho

- Block kam se kam L din ka ho, upar koi limit nahi.
- Barabar averages list me alag alag jagah lete hain.
- k lagbhag 50 million tak ho sakta hai.

> **Note:** List kabhi banani nahi padti. Bas ye jaanna hai ki chune hue value par ya usse upar kitne blocks hain.

## Hal tak pahuncho

### Example 1: teen din ki history

Scores 2, 7, 4, L = 2 aur x = 5 lo. Naye values -3, 2, -1 aur prefix sums 0, -3, -1, -2 hain. Kam se kam do door aur pehla baad wale se upar na ho aisi jodi sirf (-3, -2) hai. To ek block 5 tak pahunchta hai.

**Kyun ye example?** Ye dikhata hai ki test kaafi door wale prefix sums compare karta hai aur chhote block ko chhod deta hai.

### Brute force

Har block ka average nikaal kar sort karo. 10000 dinon me lagbhag 50 million blocks hain, jo memory aur time dono ke liye zyada hai.

### Optimal

Average kam se kam x wale blocks ki ginti x badhne par sirf ghatti hai, to 0 aur 1001 ke beech x binary search karo. k-va average wo sabse bada x hai jiski ginti kam se kam k ho. Diye x ke liye har score se x ghatao aur prefix sums P banao. i ke baad se j tak ke block ka average kam se kam x tabhi hai jab P[j] >= P[i]. j ko L se n tak chalao, P[j - L] ek ordered structure me daalo aur P[j] se upar na hone wali entries gino. Sorted list, sorted values par Fenwick tree ya merge count sab chalte hain.

## Code likho

Input padho, `kthAverage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-best-training-stretch-aver-run]]

Time complexity O(n log n · log(V / ε)) hai aur extra space O(n) hai.

Aam galti: har alag average ko ek baar ginna, ya L se lambe blocks bhool jana.

**Bahut saari cheezon me k-va best chahiye to value binary search karo aur gino.**
