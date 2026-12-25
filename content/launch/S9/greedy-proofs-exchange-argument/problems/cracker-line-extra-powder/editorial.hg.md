## Samasya

**Sabse chhota extra B batao jisse zyada se zyada m teeliyon me har patakha phat jaaye.**

```text
Input   Output
4 2     5
1 2
4 1
10 1
20 0
```

Position 4, 10 aur 20 wale patakhon se pehle gaps 1, 5 aur 9 hain. Do teeliyon se ek gap khula reh sakta hai, to 9 wala khula rehta hai aur B ko 5 wala gap band karna hai.

## Samasya samjho

- Chingari sirf aage jaati hai, chhoti position se badi ki taraf.
- Chingari theek agli position tak pahunche to bhi ginti hai.
- Ek hi B har patakhe me ek saath judta hai.

> **Note:** Input me patakhe sorted nahi hain, aur ek lambi pahunch kai patakhon ke upar se ja sakti hai.

## Hal tak pahuncho

### Example 1: ek chhote ke upar ek lambi pahunch

Patakhe (1, 6), (3, 0) aur (12, 0), ek teeli. Position 3 ke baad bhi sabse door pahunch 7 hi hai. Akela gap 12 minus 7 hai, to B = 5.

**Kyun ye example?** Isse dikhta hai ki pichhla patakha nahi, sabse door wali pahunch maayne rakhti hai.

### Brute force

B = 0, 1, 2 try karo aur har baar teeliyan gino. Jawab billion ke paas ho sakta hai, to ye bahut slow hai.

### Optimal

Sorted kram me patakhe ko apni teeli tabhi chahiye jab usse pehle ki sabse door pahunch x + r us tak na pahunche. B jodne se ye saari pahunch barabar aage badhti hain, to sabse door wala patakha wahi rehta hai. Isliye har gap apne aap band hota hai, theek tab jab B uske size jitna ya zyada ho. m teeliyon se zyada se zyada m - 1 gaps khule reh sakte hain. Sabse bade gaps khule chhodna best hai: khule chhote gap ko band bade gap se badalne par zaroori B sirf ghatega. Jawab m-wan sabse bada gap hai, ya gaps m se kam hon to 0.

## Code likho

Input padho, `extraPowder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cracker-line-extra-powder-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: theek m gaps hone par 0 bol dena.

**Jab ek hi number sab kuch barabar badhata hai, to gaps sort karo aur sabse bade khule rakho.**
