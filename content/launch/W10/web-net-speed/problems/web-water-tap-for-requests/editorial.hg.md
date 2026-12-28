## Samasya

**Har request ke liye tay karo ki client ki balti uski cost de sakti hai ya nahi, aur nahi to kitne seconds kam hain.**

```text
Input      Output
1          ok
5 2 3 6    429 1
0 asha 4   ok
1 asha 2   ok
2 asha 2   never
2 ravi 5   429 3
3 ravi 6
3 asha 3
```

Asha 5 mein se 4 tokens deti hai. Second 1 par uske paas 5/3 hai aur use mana hota hai; isme kuch kharch nahi hota, isliye second 2 par 7/3 hai aur wo 2 de sakti hai.

## Samasya samjho

- Paani barabar raftaar se aata hai, har `s` seconds mein ek saath `r` tokens nahi.
- `w` poora number hai, upar round kiya hua; kam se kam 1.
- Pehli request bhi `never` ho sakti hai; uske baad balti bhari hai.

> **Note:** Jab koi site "too many requests" kahe, browser tools ka network tab kholo: status `429` hai (RFC 6585, section 4) aur aksar `Retry-After` header batata hai kitna rukna hai. Networks bhi traffic rokne ke liye yahi balti use karte hain.

## Hal tak pahuncho

### Example 1: dheema nal

`b = 2`, `r = 1`, `s = 3`. Second 0 par 2 ki request balti khaali kar deti hai. Second 2 par 2/3 hai, aur 1 ki request mein 1/3 kam hai: wait 1. Teesre hisson mein: 2 hisse hain, 3 chahiye, har second 1 hissa aata hai.

**Kyun ye example?** Wahi numbers teesre hisson mein poore hain, isliye round karne ko kuch nahi hai.

### Brute force

Har second ka paani ek ek karke jodo. Jo client 1,000,000,000 seconds baad aaye, uske liye utne hi steps lagenge.

### Optimal

Level aur wo second yaad rakho jab use naapa tha. Beeta time guna `r` naya paani hai, isliye requests ke beech koi kaam nahi. `1/s` token ke hisson mein naapo to saare numbers poore hain aur 2^53 se kam rehte hain: balti mein zyada se zyada 86,400,000,000 hisse aur 10^15 hisse aate hue.

## Code likho

Ek `TapLimiter` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(clients) hai.

Aam galti: `r / s` ko decimal number ki tarah jodna. Das baar 0.1 theek 1 nahi hota, aur jo request chalni chahiye use mana ho jaata hai.

**Unit itni chhoti chuno ki kahani ka har number poora ho.**
