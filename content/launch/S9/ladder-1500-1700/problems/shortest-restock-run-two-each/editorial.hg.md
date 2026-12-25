## Samasya

**Deliveries ka sabse chhota hissa dhoondo jo har urgent dawai kam se kam do baar laaye.**

```text
Input         Output
6 3           4 2
1 2 0 3 3 1
```

Delivery 4 aur 5 dono me dawai 0 aur 1 hain. Akeli delivery do baar nahi gin sakte, isliye length 2 best hai.

## Samasya samjho

- Har delivery dawaiyon ka ek set hai jo bits me likha hai.
- `need` ke bahar ki dawaiyon ko ignore kar sakte ho.
- Jawab start aur length hai, aur kuch kaam na kare to `-1 -1`.

> **Note:** Ek delivery kisi dawai ki ginti me zyada se zyada 1 jodti hai, isliye jawab 2 se chhota kabhi nahi hota.

## Hal tak pahuncho

### Example 1: sirf ek urgent dawai

Maan lo sirf dawai 0 urgent hai aur log 1, 0, 1, 1 hai. Right end delivery 3 tak pahunchta hai aur ginti 2 hoti hai, to hissa 1 se 3 ki length 3 hai. Delivery 1 hatane par ek hi arrival bachta hai. Phir delivery 4 se ginti 2 hoti hai, to left end delivery 3 par aata hai, aur hissa 3 se 4 ki length 2 hai.

**Kyun ye example?** Isme dikhta hai ki kaam karne ke baad hissa left se chhota hota hai.

### Brute force

Har delivery se shuru karke aage padho jab tak saari ginti 2 na ho. Jab achhe hisse lambe hon to ye karib 5 billion steps hain.

### Optimal

Jo hissa kaam karta hai wo badhne par bhi kaam karta hai. Isliye right end aage jaaye to best left end peeche nahi aata. 20 me se har dawai ke liye gino ki hisse ki kitni deliveries me wo hai. Right par nayi delivery jodo. Jab tak har urgent dawai ki ginti 2 ya zyada ho, hissa strictly chhota ho to record karo, phir left wali delivery hatao. Dono ends zyada se zyada n baar chalte hain, aur har kadam 20 ginti chhoota hai.

## Code likho

Input padho, `shortestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-restock-run-two-each-run]]

Time complexity O(20 · n) hai aur extra space O(20) hai.

Aam galti: hisse ka sirf OR rakhna. Wo nahi bata sakta ki dawai do baar aayi ya nahi, aur delivery bhool nahi sakta.

**Jab bits ke set se cheezein hatani hon, to har bit ki ginti rakho.**
