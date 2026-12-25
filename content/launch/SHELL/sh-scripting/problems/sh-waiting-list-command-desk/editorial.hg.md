## Samasya

**Arguments mein aayi commands se script har train ki ordered waiting list kaise rakhe?**

```text
Input                   Output
4                       12952 2
book,12952,Ravi,Meena   12952 3
book,12952,Ravi,Imran   12952 2
cancel,12952,Meena      Ravi,Imran
show,12952              12952 2
```

Pehli command train `12952` par do naam daalti hai. Doosri sirf `Imran` jodti hai, kyunki `Ravi` pehle se hai. `Meena` cancel hone par do bachte hain, to `show` `Ravi,Imran` print karta hai, aur report `12952 2` kehti hai.

## Samasya samjho

- Har command mein naamon ki ginti alag hoti hai.
- Ek hi naam do trains par ho to do baar gina jaata hai.
- Report har train ki pehli booking ke order mein chalti hai, number ke order mein nahi.

> **Note:** space wala naam ek hi argument rehna chahiye.

## Hal tak pahuncho

### Example 1: jaakar lautne wala naam

Ek train par `Om,Jai` book karo: slots mein `Om`, `Jai`. `Om` cancel karo: uska slot khaali aur key hat jaati hai. `Om` phir book karo: end mein naya slot. `show` khaali slot chhod kar `Jai,Om` print karta hai.

**Kyun ye example?** isse dikhta hai ki lautne wala list ke end mein jaata hai.

### Brute force

Saari bookings ek indexed array mein rakho aur har naam ke liye shuru se dhoondho. Sahi hai, par bahut kaam dobara hota hai.

### Optimal

`$1` aur `$2` save karke `shift 2` karo, taaki `"$@"` mein sirf naam rahein. `train,name` key wala associative array turant batata hai ki naam list mein hai ya nahi aur kis slot mein. Do indexed arrays har slot ka naam aur train booking order mein rakhte hain. Ek aur associative array sizes rakhta hai, aur indexed array `order` mein har train pehli booking par judti hai.

## Code likho

Input padho, `handle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q^2) hai aur extra space O(q) hai.

Aam galti: report ko `"${!known[@]}"` se print karna; associative array ki keys kisi kaam ke order mein nahi aati.

**Cheez dhoondhne ke liye associative array, aur order yaad rakhne ke liye indexed array.**
