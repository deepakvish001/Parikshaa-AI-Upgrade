## Samasya

**Har switch ke baad lit patches ki ginti print karo.**

```text
Input       Output
1           1 2 1 2 2
6 5
2 4 3 3 1
```

Lamp 2 aur 4 se 1 aur phir 2 patches hote hain. Lamp 3 unhe jodta hai, uska doosra press unhe todta hai, aur lamp 1 sirf ek patch ko lamba karta hai.

## Samasya samjho

- Ek press theek ek lamp flip karta hai.
- `n` ek billion ho sakta hai, isliye sirf dabaaye gaye lamp hi store ho sakte hain.
- Har raat andhere se shuru hoti hai.

> **Note:** Jawab sirf chalu lamps par depend karta hai, aur ek press use zyada se zyada ek se badalta hai.

## Hal tak pahuncho

### Example 1: do patches ka milna

7, phir 9, phir 8 dabao. Ginti 1 aur 2 hai. Lamp 8 ke dono padosi chalu hain, to badlav 1 - 2 = -1 aur ginti 1. 8 dobara dabao: badlav 2 - 1 = +1, ginti 2.

**Kyun ye example?** Ye us akele case ki dono dishayein dikhata hai jisme do patches ek saath shamil hote hain.

### Brute force

Har press ke baad chalu lamps sort karo aur tootne ki jagah gino. 100000 presses par ye billions of steps hai, par stress test ke liye seedha saathi.

### Optimal

Chalu lamps set me rakho. Lamp x ke liye gino ki x-1 aur x+1 me se kitne set me hain. x chalu ho to 1 minus wo number jodo. Band ho to wo number minus 1 jodo.

## Code likho

Input padho, `litBlocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:platform-lamp-lit-blocks-run]]

Time complexity O(q) expected per night hai aur extra space O(q) hai.

Aam galti: pichhli raat ka set rakhe rehna, ya bhool jaana ki dono padosi chalu ho sakte hain.

**Jawab ko dobara ginne ke bajaye ek badlav jise chhoo sakta hai, usse update karo.**
