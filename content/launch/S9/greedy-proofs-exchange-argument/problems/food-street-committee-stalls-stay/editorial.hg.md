## Samasya

**Kam se kam aam bookings mana karo taaki street par kabhi k se zyada stall na hon.**

```text
Input    Output
4 2      1
1 10 0
2 4 0
3 6 1
5 8 0
```

Time 3 par committee ka stall aata hai aur dono jagah bhari hain. 10 tak rehne wala stall mana karna sabse achha hai, phir kahin overflow nahi hota.

## Samasya samjho

- `e` par khatam hone wala stall apni jagah `e` par shuru hone wale ko de deta hai.
- `c = 1` wali booking rehni hi hai.
- `-1` ka matlab: kisi time sirf committee hi zyada hai.

> **Note:** Mana hone wali booking pehle wali bhi ho sakti hai, zaroori nahi ki abhi aayi ho.

## Hal tak pahuncho

### Example 1: der se aane wala committee stall

k = 1, stall 1 se 10 aam, phir committee stalls 2 se 3 aur 4 se 5. Time 2 par lamba wala mana hota hai. Phir time 4 khaali hai, to jawab 1.

**Kyun ye example?** Naye wale ko mana karna mumkin hi nahi, aur purana lamba stall sab kuch rokta hai.

### Brute force

Mana karne wali aam bookings ka har set try karo. Ye 2^30000 sets hain.

### Optimal

Start time ke kram me chalo aur accept kiye stall rakho. Pehla overflow kisi start s par hota hai, aur tab koi ek active aam stall jaana hi hai, plan koi bhi ho. Saare active stall s se apne end tak har pal ghere hain. Isliye sabse der tak rehne wala baaki sab ki ghiri jagah aur usse zyada gherta hai; use mana karne se baad ke pal ko sirf faayda hai. Committee stall kabhi candidate nahi. Overflow par koi aam stall active na ho to jawab -1. End times ka min-heap jagah khaali karta hai, aur aam bookings ka max-heap sabse der wala end deta hai.

## Code likho

Input padho, `fewestRefused` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:food-street-committee-stalls-s-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse der wale ke bajaye naye wale ya sabse lambe ko mana karna.

**Capacity se zyada ho to wo hatane layak cheez chhodo jo future ko sabse der tak rokti.**
