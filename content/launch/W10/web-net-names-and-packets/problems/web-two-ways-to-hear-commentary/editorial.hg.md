## Samasya

**Har arrival par har app ko kya milta hai, ek UDP par aur ek TCP par?**

```text
Input      Output
5          udp batter | tcp batter
1 batter   udp the | tcp -
3 the      udp ball | tcp -
4 ball     udp hits | tcp hits the ball
2 hits     udp hard | tcp hard
5 hard
```

Piece 3 aur 4 piece 2 se pehle aate hain. Radio unhe turant bajata hai. Text app ko tab tak kuch nahi milta jab tak piece 2 na aaye, aur phir teen words ek saath.

## Samasya samjho

- Ek arrival par text app ko koi word nahi, ek word ya kai words mil sakte hain.
- Agar koi piece kabhi nahi aata, to text app ko uske baad kuch nahi milta, chahe kitna bhi aaye.
- Piece copy hai ya nahi ye number batata hai, word nahi.

> **Note:** Web pages ko aam taur par har byte order mein chahiye: HTTP/1.1 aur HTTP/2 TCP (RFC 9293) par chalte hain. Live calls aksar UDP (RFC 768) use karte hain, jahan late word kisi kaam ka nahi.

## Hal tak pahuncho

### Example 1: match ka ek over

Arrivals 2, 1, 2, 3. Piece 2 roka gaya, agla chahiye 1. Piece 1 aaya: 1 aur 2 de do, ab 3 chahiye. 2 ki copy 3 se chhoti hai, isliye phenk di. Piece 3 turant de diya.

**Kyun ye example?** isme jaldi aaya piece, bhara hua gap aur copy, teeno hain.

### Brute force

Roke hue pieces array mein rakho aur har arrival ke baad sort karo. Jab 40000 pieces pehle wale ke peeche ruke hon, to ye karodon comparisons hain.

### Optimal

UDP bas word return karta hai. TCP ke liye `next` rakho, wo number jiska app intezaar karta hai, aur roke hue pieces ka `Map`. `next` se chhota piece phenk do. Warna use store karo, aur jab tak map mein `next` hai, use do aur aage badho. Har piece map mein ek baar jaata hai aur ek baar nikalta hai.

## Code likho

Ek `Listener` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `while` ki jagah `if` lagana: gap bharne par sirf ek piece nikalta hai aur baaki peeche reh jaate hain.

**UDP jo aata hai wo deta hai; TCP jo agla hai wo deta hai.**
