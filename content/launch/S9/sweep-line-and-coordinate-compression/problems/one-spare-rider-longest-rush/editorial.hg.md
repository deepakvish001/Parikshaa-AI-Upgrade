## Samasya

**d minute ki ek extra shift aise lagao ki kam se kam k riders wala sabse lamba samay jitna ho sake utna lamba ho.**

```text
Input   Output
3 2 3   10
0 10
0 4
6 10
```

0 se 4 aur 6 se 10 tak 2 riders hain, beech me 1. Spare 4 se 6 bhar deta hai aur run 10 minute ka ho jaata hai.

## Samasya samjho

- l se r wali shift r - l minute dhakti hai.
- Spare 1 rider jodta hai, to wahi madad karta hai jahan theek k - 1 riders hain.
- Spare saari shifts se pehle ya baad tak nikal sakta hai.

> **Note:** Time 10^9 tak hai, isliye tukdon ke saath kaam karo, ek ek minute ke saath nahi.

## Hal tak pahuncho

### Example 1: do gaddhe aur ek deewar

k = 1, d = 3 aur shifts 0 se 2, 3 se 5, 20 se 25 lo. Gaddhe 2 se 3 aur 5 se 20 hain. 2 se shuru window 2 se 5 dhakti hai, pehla gaddha bharti hai aur run 0 se 5 deti hai. 5 se shuru window 3 se 8 deti hai, run 5. 20 par khatm window 17 se 25 deti hai, run 8. Jawab 8.

**Kyun ye example?** Yahan best window gaddhe par khatm hoti hai, to sirf starts aazmana fail hota.

### Brute force

Har start minute aazmao aur timeline scan karo. Minute 10^9 tak hain, ye chal nahi sakta.

### Optimal

Events sweep karke k se kam riders wale tukde likho, dono taraf ke anant tukde bhi. k - 1 se neeche deewar hai. Window khiskane par run tab tak nahi ghatta jab tak uska koi sira tukde ke kinare se na mile, to sirf theek hone wale start se shuru ya end par khatm windows aazmao. Start ke liye run pichhle tukde ke end se shuru hota hai; pointer ko us pehle tukde tak le jao jo deewar ho ya fit na ho, aur wahin ruko, ya window ke end par agar wo baad me hai. End ke liye time ko negative karo, list ulto aur wahi code chalao.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-spare-rider-longest-rush-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bhoolna ki gaddha bharne ke baad bache spare minutes agle gaddhe me bhi run badhate hain.

**Ek extra window lagani ho to use kisi kinare se milao aur pointer se dekho kahan tak madad karti hai.**
