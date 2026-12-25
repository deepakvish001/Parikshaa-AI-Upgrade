## Samasya

**Sabse zyada marks nikalo jab sawaal kram se padhne hain aur skip kiye sawaal padhne me bhi time lagta hai.**

```text
Input    Output
1        11
4 12 2
5 6
3 5
4 6
9 30
```

Sawaal 2 ke baad rukne par solve ke liye 8 minute bachte hain, jo 5 aur 3 ke liye kaafi hain. Sawaal 3 ya 4 tak jaane me padhai ka kharch fayde se zyada hai.

## Samasya samjho

- Aakhri solve kiye sawaal tak ke saare sawaal padhe jaate hain.
- Uske baad ruk jaate ho, to aage ke sawaal kuch kharch nahi karte.
- Ek sawaal zyada se zyada ek baar solve hota hai.

> **Note:** Padhne ka kharch is par depend nahi ki kaunse solve kiye, sirf is par ki kahan tak gaye.

## Hal tak pahuncho

### Example 1: der me rakha bada sawaal

T = 9, r = 2 aur sawaal (3, 4), (3, 4), (3, 20) lo. Teeno padhne me 6 lagte hain, 3 minute bachte hain: aakhri solve karke 20 milte hain. Do ke baad rukne par 5 minute bachte hain aur sirf 4 marks.

**Kyun ye example?** Isse dikhta hai ki kam solving time bachne par bhi sabse door tak jaana best ho sakta hai.

### Brute force

Har set aazmao aur uske aakhri sawaal tak padhai ka kharch jodo. Har sawaal se ye double hota hai, to sirf stress test ke liye hai.

### Optimal

Sawaalon ko kram se solving time par 0/1 knapsack me daalo, capacity upar se neeche bharo. Sawaal k ke baad wahan rukne ka jawab table ki `T - r × k` wali value hai. Saare k me best lo.

## Code likho

Input padho, `bestMarks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:recruitment-paper-reading-time-run]]

Time complexity O(n · T) hai aur extra space O(T) hai.

Aam galti: har sawaal ke weight me `r` jodna. Isse skip free ho jaata hai, jabki skip free nahi hai.

**Jab kharch sirf is par ho ki kahan tak gaye, to doori fix karo aur baaki knapsack par chhodo.**
