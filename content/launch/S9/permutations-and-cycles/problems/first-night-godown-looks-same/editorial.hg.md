## Samasya

**Wo pehli raat batao jab har shelf phir apna pehla colour dikhaye, modulo `1000000007`.**

```text
Input       Output
5           6
2 3 1 5 4
1 2 3 4 5
```

Rounds me 3 aur 2 shelves hain aur koi colour repeat nahi hota, to har round ko apni poori length chahiye. 3 aur 2 ka lcm 6 hai.

## Samasya samjho

- `p[i]` batata hai ki shelf `i` ka parcel har raat kahan jaata hai.
- Sirf colours matter karte hain, to round apne parcels ke lautne se pehle bhi sahi dikh sakta hai.
- Jawab kam se kam 1 hai.

> **Note:** Length `len` wale round ka period hamesha `len` ko divide karta hai.

## Hal tak pahuncho

### Example 1: chhe shelves ka round jisme word repeat hota hai

6 shelves ke round me colours 1, 2, 1, 2, 1, 2 hain. 2 jagah ghumane se kuch nahi badalta, to period 2 hai. Doosre 3 shelves ke round me 5, 5, 6 hain aur period 3 hai. Godown pehli baar lcm(2, 3) = 6 raaton baad waisa dikhta hai.

**Kyun ye example?** Pehle round me 6 shelves hain par colours bahut pehle repeat ho jaate hain, to sirf lengths se jawab galat aayega.

### Brute force

Saare colours raat-dar-raat chalao jab tak pehli shaam se match na ho. Jawab kai alag primes ka lcm ho sakta hai, darjanon digits wala number, to ye kabhi khatam nahi hota.

### Optimal

Shelves aise rounds me bat jaati hain jo kabhi mix nahi hote. Ek round ko gol word ki tarah padho. `t` raaton baad round sahi tabhi dikhta hai jab word ko `t` se ghumane par wahi rahe. Sabse chhota aisa `t` prefix function se milta hai: `len - fail[len-1]` lo, aur use tabhi maano jab wo `len` ko divide kare, warna period `len` hai. Godown ko saare rounds ek saath chahiye, isliye periods ka lcm lo. Lcm banakar divide mat karo: har period ko primes me todo, har prime ki sabse badi power rakho, aur unhe modulo me multiply karo.

## Code likho

Input padho, `sameLook` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-night-godown-looks-same-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: modulus se kat chuke jawab ke saath `gcd` nikaalna. Tab wo gcd bekaar hota hai.

**Ek cycle, ek gol word; kai cycles, prime powers ka ek lcm.**
