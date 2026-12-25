## Samasya

**Kam se kam k sheets ke neeche wala area batao, jab har sheet ek hi kone se shuru hoti hai.**

```text
Input   Output
3 2     11
5 2
3 4
4 3
```

Strip 0 se 3 me heights 2, 3 aur 4 hain, doosri sabse badi 3 hai. Strip 3 se 4 me heights 2 aur 3 hain, to 2. Strip 4 se 5 me ek hi sheet hai. Area 9 + 2 = 11 hai.

## Samasya samjho

- Sheet sirf apne door wale kone se di jaati hai.
- Sheet kisi strip tak pahunchti hai agar uska x strip ke right edge se kam na ho.
- Agar k, n se zyada ho to jawab 0 hai.

> **Note:** Jawab 10^18 ke kareeb ja sakta hai, isliye 64-bit number lo.

## Hal tak pahuncho

### Example 1: ek seedhi jaisi shakal

k = 2 lo aur sheets (6, 1), (4, 5), (2, 8). x = 6 se 4 tak sirf ek sheet hai. 4 se 2 tak heights 1 aur 5 hain, doosri sabse badi 1 hai, area 2. 2 se 0 tak heights 1, 5 aur 8 hain, doosri sabse badi 5 hai, area 10. Total 12.

**Kyun ye example?** Lambi sheet judte hi doosri sabse badi height badal jaati hai, chahe wo sheet khud jawab na ho.

### Brute force

Har strip ke liye us tak pahunchne wali sab sheets ki heights jodo aur sort karo. 40000 strips aur 40000 sheets par ye arbon steps hain.

### Optimal

Sabse bade x se 0 ki taraf sweep karo. Sheets sirf judti hain. Strip me height h kam se kam k sheets ke neeche tabhi hai jab k judi sheets utni lambi hon, to dhaki height k-th sabse badi hai. k sabse badi heights min-heap me rakho, zyada hon to sabse chhoti nikaalo, aur width gunaa top jodo.

## Code likho

Input padho, `sheetArea` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:corner-sheets-with-enough-laye-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har height ko ek hi baar rakhna. Barabar height ki do sheets do layers hain.

**Jab cheezein sirf judti hain, to k-th sabse badi value size k wale heap ka top hai.**
