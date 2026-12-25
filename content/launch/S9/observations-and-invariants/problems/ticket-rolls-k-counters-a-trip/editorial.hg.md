## Samasya

**Jab har trip k alag counters par ek-ek roll jodti hai, to saare counters barabar karne ki kam se kam trips batao.**

```text
Input     Output
3         4
4 3       3
5 1 1 1   -1
3 2
2 2 5
4 2
1 0 0 0
```

Pehla station 5 par 4 trips me barabar hota hai. Doosra 3 trips me 5 par. Teesre me 4T − 1 rolls jodne padte hain, jo odd hai, to do-do me kabhi nahi batta.

## Samasya samjho

- Trips ki ginti kul jude rolls divided by k hai.
- Ek counter ko ek trip me zyada se zyada ek roll milta hai.
- Har trip me chune hue counters badal sakte hain.

> **Note:** Counters mat chuno. Bas poocho ki final value T tak pahuncha ja sakta hai ya nahi.

## Hal tak pahuncho

### Example 1: har trip me do rolls

Counters 0, 2, 3 aur k = 2. T = 3 par zaroorat 3, 1, 0 hai: total 4 yaani 2 trips, par pehle counter ko 3 chahiye. T = 5 par zaroorat 5, 3, 2 hai: total 10 yaani 5 trips, aur koi zaroorat 5 se zyada nahi.

**Kyun ye example?** T = 3 par total theek divide hota hai, phir bhi fail. Dono niyam chahiye.

### Brute force

Har T aur har trip me counters ka har chunav try karo. Badi values par lagbhag 10^12 trips hoti hain.

### Optimal

T tab possible hai jab `D = nT − sum`, k ka multiple ho aur har zaroorat `T − a[i]` zyada se zyada `D / k` ho; tab rolls hamesha trips me baante ja sakte hain. Sabse badi zaroorat `T − smallest` hai, to doosra niyam `T·(n − k) ≥ sum − k·smallest` hai. Isse aur sabse bade stock se sabse chhota T lo. Pehla niyam zyada se zyada k ke period par dohrata hai, to k values try karo. n = k ho to counters pehle se barabar hone chahiye.

## Code likho

Input padho, `minTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ticket-rolls-k-counters-a-trip-run]]

Time complexity O(n + k) per station hai aur extra space O(1) besides the input hai.

Aam galti: sirf divisibility check karna, ya T ko ek-ek karke 10^12 tak badhana.

**Pehle dhoondho ki har final state ko kya maanna padega, phir check karo ki wahi kaafi bhi hai.**
