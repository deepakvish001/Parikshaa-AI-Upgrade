## Samasya

**`d` minute ke delay par board kaunsa message dikhata hai?**

```text
Input   Output
3       ON TIME
0       SLIGHTLY LATE
10      LATE
40
```

Delay `0` par `ON TIME` aata hai. Delay `10`, `1` se `15` tak mein hai, isliye thoda sa late. Delay `40`, `15` se upar aur `180` se neeche hai, isliye `LATE`.

## Samasya samjho

- `d` negative ho sakta hai, aur uska apna message hai.
- `15`, `SLIGHTLY LATE` mein aata hai aur `180`, `REFUND` mein.
- Function har train ke liye ek baar call hota hai aur ek line print karta hai.

> **Note:** do limits `15` aur `180` par hi galtiyan hoti hain.

## Hal tak pahuncho

### Example 1: limit wali train

Delay `15` lo. Wo `0` se kam nahi hai aur `0` ke barabar bhi nahi. Agla test `-le 15` true hai, to board `SLIGHTLY LATE` dikhata hai. Delay `16` us test mein fail hota hai, `-lt 180` pass karta hai aur `LATE` dikhata hai.

**Kyun ye example?** ek minute se message badal jaata hai, isliye har test ka sign zaroori hai.

### Brute force

Paanch alag `if` blocks likho, har ek mein range ke dono ends. Chalta hai, par har limit do baar likhni padti hai, aur ek chook se gap reh jaata hai ya do messages print hote hain.

### Optimal

Ranges ko badhte order mein ek `if`, `elif`, `else` chain mein rakho. Bash pehle true test par ruk jaata hai. Isliye jab `15` wala test chalta hai, hume pata hai ki `d` kam se kam `1` hai. Har branch ko sirf upar wala end chahiye, aur aakhri `else` baaki sab le leta hai.

## Code likho

Input padho, `train_status` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `[[ $d > 15 ]]` likhna. Wahan `>` text compare karta hai, to `5`, `15` se bada maana jaata hai, kyunki character `5`, `1` ke baad aata hai.

**Bash mein numbers `-lt` jaise operators se compare hote hain, `<` aur `>` se nahi.**
