## Samasya

**Best programme ka size batao, aur kuch me tatha har ek me aane wale acts gino.**

```text
Input   Output
4       3 4 2
1 3
2 4
5 7
8 9
```

Act 1 aur 2 overlap karte hain, to unme se ek hi aata hai; act 3 aur 4 dono ke baad fit hote hain.

## Samasya samjho

- Acts chhoo sakte hain.
- "Kuch" wo acts ginta hai jo kisi best programme me aa sakte hain.
- "Har" wo acts ginta hai jinhe chhoda nahi ja sakta.

> **Note:** Ek greedy run sirf ek best programme deta hai, jabki wo bahut saare ho sakte hain.

## Hal tak pahuncho

### Example 1: ek jagah ke do umeedwaar

(1, 2), (1, 3), (4, 5) lo. Best size 2 hai. Pehle do ke pehle 0 aur baad me 1 act hai, to dono jagah 1 par fit hain. Teesra jagah 2 par akela hai. To kuch = 3 aur har = 1.

**Kyun ye example?** Jis jagah ke do umeedwaar hain wahan koi pakka nahi.

### Brute force

Saare 2^n sets aazmao aur sabse bade rakho. Ye karib 20 acts tak chalta hai.

### Optimal

Baar baar sabse pehle khatam hone wala act lene se ends ki list banti hai; minute x tak ke ends ki ginti x tak khatam hone wale max acts hai. Aakhri start se yahi karne par minute ke baad ke max acts milte hain. Act i chal sakta hai agar ye do ginti plus 1 best size ho. Kisi bhi best programme me aisa act jagah before + 1 par hota hai: baad me ho nahi sakta, aur pehle ho to usse pehle acts kam pad jaate. Har best programme har jagah bharta hai, to act pakka tabhi hai jab apni jagah ka iklauta chalne wala ho.

## Code likho

Input padho, `bestProgrammes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-acts-that-fit-some-best-n-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf do greedy programmes dekhna.

**Dono taraf ki ginti lo, phir har layer dekho.**
