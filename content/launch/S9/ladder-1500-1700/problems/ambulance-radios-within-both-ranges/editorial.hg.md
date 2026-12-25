## Samasya

**Radio ke wo pairs gino jinke codes ka XOR dono strengths se zyada nahi.**

```text
Input     Output
4         3
1 4 6 3
7 5 2 6
```

Linked pairs hain radio 1 aur 2, 1 aur 4, aur 2 aur 3. Baaki teen pairs ka gap weak strength se zyada hai.

## Samasya samjho

- Gap dono codes ka XOR hai.
- Dono strengths gap se kam nahi honi chahiye, isliye sirf chhoti wali matter karti hai.
- Strength ke barabar gap allowed hai.

> **Note:** Do values ke minimum wali shart aasaan ho jaati hai jab items ko us value ke sorted order me lo.

## Hal tak pahuncho

### Example 1: alag strengths wale teen radios

Codes 2, 3 aur 6 lo, strengths 9, 1 aur 4. Strength ke order me code 2, code 6, code 3 aate hain. Code 2 ko kuch nahi milta. Code 6 ka code 2 se gap 4 hai aur strength 4 hai, to ek link. Code 3 ki strength 1 hai: 2 se gap 1 hai, link; 6 se gap 5 hai, link nahi. Jawab 2 hai.

**Kyun ye example?** Isme dikhta hai ki har pair weak radio se judge hota hai, us waqt jab wo aata hai.

### Brute force

Saare pairs test karo, 60000 radios ke liye karib 1.8 billion.

### Optimal

Radios ko sabse strong se sabse weak sort karo. Jab koi radio aata hai, pehle wale sab usse kam strong nahi hote, to pair tabhi chalta hai jab gap current strength se zyada na ho. Pehle wale codes ko bit prefixes ke tree me rakho, har node me likho kitne codes usse guzarte hain. `code XOR other ≤ limit` wale codes ginne ke liye upar ke bit se chalo. Limit ka bit 1 ho to jo codes yahan gap me 0 banate hain wo pakka chhote hain, to poora node jodo aur doosre child me jao. Limit ka bit 0 ho to 0 banane wale child me jao. Aakhir me theek limit dene wale codes jodo. Phir apna code daalo. Codes 2^20 se chhote hain, to tree ek array me aa jaata hai.

## Code likho

Input padho, `countLinks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ambulance-radios-within-both-r-run]]

Time complexity O(20 · n + n log n) hai aur extra space O(2^21) hai.

Aam galti: weak se strong sort karna, jisse badi strength check hoti hai.

**Jo limit minimum hai usse sort karo, phir ek taraf wale sawaal poochho.**
