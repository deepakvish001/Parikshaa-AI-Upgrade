## Samasya

**0 se m tak wo key dhoondo jiska XOR values ka total sabse bada ho, aur aisi sabse chhoti key.**

```text
Input   Output
3 5     5 16
1 0 2
```

Codes 1, 0 aur 2 hain aur limit 5 hai. 4 wala bit kisi code me nahi, to use on karne se teeno numbers me 4 judta hai.

## Samasya samjho

- Key ek hi number hai jo har dabbe par lagta hai.
- 0 se m tak har key allowed hai, m khud bhi.
- Total karib 10^14 ho sakta hai, isliye 64-bit type chahiye.

> **Note:** Neeche ka bit upar wali jagah se kam lagta hai, par faayda paane wale dabbon ki ginti har jagah alag hoti hai.

## Hal tak pahuncho

### Example 1: top bit hamesha best nahi

Codes 0, 0, 0, 1 aur 2 lo, limit 4. Bit 0 on karne se total 3 badalta hai, bit 1 se 6 aur bit 2 se 20. Key 4 ko 20 milta hai. 4 se chhoti keys ko zyada se zyada 3 + 6 = 9 milta hai. To yahan 4 jeetta hai. Agar bit 2 sirf 8 deta, to key 3 jeetti.

**Kyun ye example?** Isse dikhta hai ki upar ke bit aur neeche ke bits me choice ginti par depend karti hai.

### Brute force

Har key try karo aur saare dabbe jodo. Ek billion keys aur 100000 dabbe kabhi khatam nahi honge.

### Optimal

Key ka bit b har code ka bit b palat deta hai. Agar `ones` codes me wo bit hai, to total `(n - 2 · ones) · 2^b` se badalta hai. Ye baaki bits par depend nahi karta. m se chhoti key pehli baar wahan alag hoti hai jahan m me 1 aur key me 0 ho. Us jagah ke upar key m jaisi hai. Neeche kuch bhi chalta hai, to sirf positive change wale bits lo. In keys ko aur m ko compare karo, aur barabar total par chhoti key rakho.

## Code likho

Input padho, `bestKey` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scanner-key-under-the-limit-run]]

Time complexity O(30 · n + 900) hai aur extra space O(30) hai.

Aam galti: upar se greedy bits lena. Ek bada bit kai chhote bits se kam faayda de sakta hai.

**Upper bound ho to tay karo ki number pehli baar kahan chhota hota hai, uske baad sab azaad hai.**
