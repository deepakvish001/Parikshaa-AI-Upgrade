## Samasya

**Kaunse commands file ki sirf `from` se `to` tak ki lines dikhate hain aur unhe ginte hain?**

```text
Input         Output
2 4           idli sambar
poha          dal rice
idli sambar   roti sabzi
dal rice      printed: 3
roti sabzi
kheer
```

Range 2 se 4 `poha` ko chhodti hai, agli teen dishes leti hai aur `kheer` se pehle rukti hai, isliye ginti 3 hai.

## Samasya samjho

- Range file ke ant se aage ja sakti hai, ya uske baad shuru ho sakti hai.
- `X` nikli hui lines ginta hai, range ka size nahi.

> **Note:** `tail -n +3` aur `tail -n 3` ke matlab alag hain.

## Hal tak pahuncho

### Example 1: ant se aage jaati range

Menu mein lines `a`, `b`, `c` hain aur range 2 se 6 hai. `tail -n +2` deta hai `b`, `c`. `head -n 5` paanch lines maangta hai par do hi aati hain, to dono nikal jaati hain. `wc -l` kehta hai 2, jabki range mein paanch numbers the.

**Kyun ye example?** ye dikhata hai ki ginti naapni padti hai, calculate nahi karni.

### Brute force

File par `read` wala loop chalao, har line par counter 1 badhao aur counter range mein ho to line print karo. Chalta hai, par lamba hai aur blank lines ya spaces mein galti aasaan hai.

### Optimal

`tail -n "+$from"` apna output line `from` se shuru karta hai. Use `head -n` mein pipe karo, `to - from + 1` ke saath, jo `$(( ))` mein nikalta hai. Result ko file mein rakho, `cat` se dikhao aur `wc -l < slice.txt` se gino. `<` wala tareeka sirf number deta hai, aur `$( )` use `echo` line mein daal deta hai.

## Code likho

Input padho, `menu_slice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `head -n to` ke baad range jitna `tail -n` lagana, jo chhoti file mein `from` se pehle ki lines utha leta hai.

**Aage se `tail -n +` se kaato, peeche se `head` se.**
