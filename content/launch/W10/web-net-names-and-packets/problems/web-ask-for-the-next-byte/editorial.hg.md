## Samasya

**Har segment ke baad pehla missing byte kaunsa hai, aur usse aage kitne pehle se aa chuke hain?**

```text
Input   Output
5 1     5 0
1 4     5 3
9 3     7 3
5 2     12 0
7 2     12 0
5 2
```

Chautha segment sirf 7 aur 8 laata hai, phir bhi jawab paanch badhta hai, kyunki 9, 10 aur 11 wait kar rahe the.

## Samasya samjho

- Jawab kabhi chhota nahi hota.
- Segment chahiye wale byte se pehle shuru hokar bhi kuch naya la sakta hai.
- Wait karne wale alag alag bytes gine jaate hain, segments nahi.

> **Note:** Wireshark is number ko `Ack` naam se dikhata hai. Ek hi number ke kai jawab sender ko batate hain ki kuch missing hai. Rule RFC 9293, section 3.4 mein hai.

## Hal tak pahuncho

### Example 1: do strips ko jodne wali strip

`first` 0 lo. Bytes 4 se 5 aate hain, phir 8 se 9: jawab 0, wait mein 2 aur phir 4. Bytes 5 se 8 dono tukdon ko chhute hain, isliye ek tukda 4 se 9 bachta hai: 6 wait mein. Bytes 0 se 3 chahiye wale byte se shuru hote hain aur use chhute hain. Jawab 10, aur wait mein kuch nahi.

**Kyun ye example?** Isme dono tarah ka judna dikhta hai: gap ke peeche, aur bilkul aage.

### Brute force

Har baar saare rakhe segments dekho. 50,000 wait karte segments par ye ek billion se zyada steps hain.

### Optimal

Sirf wait karte tukde rakho, sorted aur ek doosre ko na chhute hue. Pehle chahiye wale byte se pehle ka hissa kaat do. Binary search pehla tukda dhoondhta hai jise segment chhu sakta hai; jab tak padosi chhute rahen unhe nikaalo aur segment ko bada karo. Ab wo chahiye wale byte se shuru ho to number uske end par le jao. Warna use list mein wapas rakho. Har nikaale ya rakhe tukde ke saath ginti badalti hai.

## Code likho

Input padho, `askNext` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Jaldi shuru hone wale segment ko repeat maan lena. Uske aakhri bytes hi missing wale ho sakte hain.

**Bytes nahi, tukde yaad rakho, aur pehle gap ko bolne do.**
