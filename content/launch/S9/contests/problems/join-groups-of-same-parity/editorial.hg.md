## Samasya

**Batao kaun jeetta hai jab do captains baari-baari same parity wale groups jodte hain.**

```text
Input       Output
3           Meher
3           Aman
1 3 2       Meher
2
2 4
5
1 1 1 1 2
```

Pehle game me 2 odd aur 1 even group hain. End me sirf ek even group bachta hai, to 2 moves hoti hain aur Meher jeetti hai.

## Samasya samjho

- Do odd sizes ka sum even hota hai, aur do even ka bhi even.
- Har move ek group kam karti hai.
- Game tabhi rukta hai jab koi do groups same parity ke na hon.

> **Note:** Moves ka order bahut alag ho sakta hai, par unki ginti nahi.

## Hal tak pahuncho

### Example 1: odd groups se even group banta hai

3, 5, 7, 9 lo. 3 aur 5 se 8, phir 7 aur 9 se 16, phir 8 aur 16 se 24. Ye 3 moves hain, to Aman jeetta hai. Koi aur order bhi 3 hi deta hai.

**Kyun ye example?** Shuru me koi even group nahi tha, par end me ek bachta hai.

### Brute force

Saari moves khojo aur solve ho chuke sets yaad rakho. Sets bahut tezi se badhte hain.

### Optimal

Ek move do odd groups lekar ek even banati hai, ya do even lekar ek even. To odd groups 0 ya 2 se ghatte hain aur parity wahi rehti hai: odd mod 2 bachte hain. Even group tab bachta hai jab pehle se ho, ya do odd jud sakein. Moves = n minus bache groups. Ye ginti odd ho to Aman jeetta hai.

## Code likho

Input padho, `winner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:join-groups-of-same-parity-run]]

Time complexity O(total n) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki sab ek group ban jaata hai, yaani n - 1 moves.

**Jab har khela hua game barabar lamba ho, to sirf uski parity matter karti hai.**
