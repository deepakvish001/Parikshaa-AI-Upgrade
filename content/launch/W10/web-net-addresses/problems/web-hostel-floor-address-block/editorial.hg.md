## Samasya

**Block ka pehla address, aakhri address aur size nikalo, aur batao kaunse addresses usme hain.**

```text
Input                             Output
1                                 10.4.6.64 10.4.6.127 64
10.4.6.77/26                      yes no no
3
10.4.6.127 10.4.6.128 10.4.6.63
```

/26 mein 6 bits khule hain, isliye 64 addresses. 77 us group mein hai jo 64 se 127 tak hai, isliye 127 andar hai, aur 128 aur 63 bas bahar hain.

## Samasya samjho

- Bada `p` matlab chhota block: ek aur bit tay hua to block aadha.
- Likha hua address apne block mein kahin bhi ho sakta hai.
- Ek hi size ke blocks kabhi overlap nahi karte; wo ek ke baad ek lage hote hain.

> **Note:** Is tarah likhne ko CIDR kehte hain aur ye RFC 4632 mein hai. Ye laptop ki network settings mein, ghar ke router par, aur cloud ke firewall rules mein milta hai.

## Hal tak pahuncho

### Example 1: ek chhota floor

10.0.0.22/29 lo. Teen bits khule hain, isliye size 8 hai. 22 ko 8 se divide karne par 6 bachta hai, aur 22 - 6 = 16. Block 10.0.0.16 se 10.0.0.23 tak hai.

**Kyun ye example?** Likha hua address beech mein hai, isliye shuruaat tak peeche jaana dikhta hai.

### Brute force

Har address ko 32 letters mein likho aur pehle `p` milao. 50,000 addresses mein se har ek par 32 steps tak: yahan chalega, bas likhne mein lamba hai.

### Optimal

Address ko ek number `n` ki tarah padho. Ek size ke blocks usi size ke multiples par shuru hote hain, isliye pehla address `n` minus uska remainder hai. Aakhri usse `size - 1` aage hai. Phir har sawaal mein do tulna lagti hain.

## Code likho

Input padho, `floorBlock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: Mask ko `-1 << (32 - p)` se banana. JavaScript 32 ke shift ko 0 maanta hai, aur uske bit operators signed numbers dete hain, isliye /0 aur 128.0.0.0 se aage ke addresses galat ho jaate hain.

**Address ek number hai, aur block numbers ki ek range.**
