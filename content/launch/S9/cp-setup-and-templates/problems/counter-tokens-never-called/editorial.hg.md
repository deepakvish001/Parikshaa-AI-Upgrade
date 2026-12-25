## Samasya

**Har shift me wo token gino jo call nahi hue, aur unme sabse chhota batao.**

```text
Input       Output
1           4 3
6 5
2 9 1 2 0
```

Sahi calls 2, 1 aur 2 hain, to set {1, 2} hai. Chhah token me se do hata kar 4 bache, aur pehla missing 3 hai.

## Samasya samjho

- Token 1 se `n` tak ke poore numbers hain.
- Is range ke bahar type hua number ignore hota hai.
- Dobara aaya number kuch nahi jodta.

> **Note:** Total ki limit `m` par hai, `n` par nahi. Yahi ishara hai ki kaam sirf `m` par depend hona chahiye.

## Hal tak pahuncho

### Example 1: shuru ke paas ek gap

`n = 8` aur type kiye numbers 3, 1, 1, 12 lo. Set {1, 3} hai. Missing token 8 - 2 = 6 hain. Token 1 set me hai aur 2 nahi, to jawab 6 2 hai.

**Kyun ye example?** Isme ek repeat aur ek galti hai, yahi do cheezein calls ki seedhi ginti bigaadti hain.

### Brute force

1 se n tak har token ko list me check karo. n ek billion ho to ye khatam nahi hota, par n das se chhota ho to achha checker hai.

### Optimal

Sahi numbers ka set banao. Missing ki ginti `n` minus uska size hai. 1, 2, 3 aise aazmao jab tak koi set me na ho. Zyada se zyada size + 1 koshishon me rukta hai.

## Code likho

Input padho, `neverCalled` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:counter-tokens-never-called-run]]

Time complexity O(m) expected per shift hai aur extra space O(m) hai.

Aam galti: har shift ke liye size `n` ka boolean array banana, jisme time aur memory dono khatam ho jaate hain.

**Jab n bahut bada aur data chhota ho, to jo dekha wo rakho, jo ummeed hai wo nahi.**
