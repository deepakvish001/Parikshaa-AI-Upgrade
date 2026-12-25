## Samasya

**Wo keys gino jinse dikhaye numbers baari-baari upar-neeche hon, aur sabse chhoti batao.**

```text
Input   Output
3       268435456 6
5 1 3
```

Codes 5 aur 1 sabse upar bit 2 par alag hain, aur 1 aur 3 bit 1 par. Dono bits 1 hone chahiye, to sabse chhoti key 6 hai aur 2^28 keys hain.

## Samasya samjho

- `x[i]` ek code hai; `K` saare parcels ke liye same hai.
- XOR K dono padosiyon ke same bits ulatta hai, to wo unhi jagahon par alag rehte hain.
- Jawab keys ki ginti aur sabse chhoti key hai.

> **Note:** Jo bits koi pair force nahi karta wo free hain. Har free bit ginti ko double karta hai.

## Hal tak pahuncho

### Example 1: ek hi bit par do pairs

Codes 2, 4, 1 lo. Pair 2 aur 4 sabse upar bit 2 par alag hai aur upar jaana hai, to K me wahan 0 hoga. Pair 4 aur 1 bhi bit 2 par alag hai aur neeche jaana hai; 4 me wahan pehle se 1 hai, to K ko phir 0 chahiye. Ek hi bit forced hua, to 2^29 keys hain.

**Kyun ye example?** Isse dikhta hai ki pairs ek hi maang dohra sakte hain, isliye forced bits gino, pairs nahi.

### Brute force

2^30 keys me se har ek ko poori row par try karo. Ye kisi bhi time limit se bahut bahar hai.

### Optimal

x XOR K aur y XOR K me kaun bada hai, ye sirf us sabse upar wale bit h par tika hai jahan x aur y alag hain. Upar jaane ke liye x XOR K ka bit h 0 hona chahiye, to K ka bit h x ke bit h ke barabar hoga. Neeche jaane ke liye ulta. Pairs par chalo, har forced bit likho, takraav ya barabar pair par ruk jao, aur 2 ki power free bits gino.

## Code likho

Input padho, `goodKeys` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:zigzag-shelf-scanner-key-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har alag bit ki jagah har pair par ginti aadhi karna.

**Do numbers ki tulna sirf ek bit ka sawaal hai.**
