## Samasya

**Kam sawaalon me wo akela code dhoondho jiske `k` se kam cartons hain, aur batao wo kahan shuru hota hai.**

```text
Input      Output
23 3 4 1   14 13
```

Code 14 tak codes har 3 slots me badalte hain, aur 14 sirf slots 13 aur 14 bharta hai. Uske baad saare groups ek slot khisak jaate hain.

## Samasya samjho

- `ask(i)` sirf ek slot dikhata hai; poori rack kabhi nahi dikhti.
- Ek ko chhodkar har code theek `k` slots leta hai.
- Code ka number uski jagah ke baare me kuch nahi batata, isliye codes ko bas aapas me milao.

> **Note:** Chhote code ke cartons ki ginti `n % k` hai, to ye kuch poochne se pehle hi pata hai.

## Hal tak pahuncho

### Example 1: do do ke groups wali chhoti rack

`k = 2` lo aur codes `3 3 6 7 7 9 9`. Slots 1-2 wali jodi me 3 aur 3 hain: abhi seedh me. Jodi 3-4 me 6 aur 7 hain: seedh bigad gayi. To code 6 hi chhota hai aur slot 3 se shuru hota hai.

**Kyun ye example?** Isse dikhta hai ki ek bigdi hui jodi batane ke liye kaafi hai ki jawab kis taraf hai.

### Brute force

Slots kram se padho aur barabar codes ki har line naapo. `n` ek billion tak hai, to sawaal bahut zyada ho jaate hain.

### Optimal

Slot `m*k + 1` se shuru `k` slots ke group ko seedh me maano jab uske pehle aur aakhri code barabar hon. Chhote code se pehle har group seedh me hai. Chhote code se aage shuruaat `k - n % k` slots khisak jaati hai, to aise har `k` slots me do codes aate hain. Ye nahi, nahi, nahi, haan, haan wala pattern hai, aur binary search pehla haan dhoondh leta hai. Aakhri group kabhi nahi poochte: usse pehle sab seedh me hai to wahi jawab hai. Aakhri ek sawaal code padhne ke liye hai.

## Code likho

Input padho, `shortRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:short-group-on-sorted-rack-run]]

Time complexity O(log(n / k)) questions hai aur extra space O(1) hai.

Aam galti: ye maan lena ki codes 1, 2, 3 hain, aur slot ko uske group number se milana.

**Jab barabar groups ki seedh ek jagah bigde, to group ke dono sire dekho aur bigaad ko binary search karo.**
