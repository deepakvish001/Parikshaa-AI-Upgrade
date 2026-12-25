## Samasya

**Wo pehla minute nikalo jo dono timetables me ho, aur kisi bhi start se pehle na ho.**

```text
Input      Output
1          31
3 4 10 7
```

Team 10 par shuru hoti hai, to 11 se aage ki tanker visits check hoti hain. Chhathi visit, minute 31, 10 se 21 minute baad hai, jo 7 ka multiple hai.

## Samasya samjho

- Minute tabhi ginta hai jab wo `s1` aur `s2` dono se chhota na ho.
- Periods zyada se zyada 1000 hain, jabki starts bahut bade hain.
- Ho sakta hai koi common minute ho hi nahi.

> **Note:** Bade starts ke kaaran pehle wale se chalna nahi chalega. Division se seedha wahan kudo.

## Hal tak pahuncho

### Example 1: der se aane wali team

s1 = 1, p1 = 3, s2 = 10, p2 = 5 lo. 10 ke baad pehli tanker visit 10 hai, aur 10 - 10, 5 se divisible hai, to jawab 10. s2 = 11 ho to visits 13 aur 16 ke remainder 2 aur 0 hain, to jawab 16.

**Kyun ye example?** Isme start tak ki kood aur uske baad ki chhoti khoj dono dikhte hain.

### Brute force

Baad wale start ke baad p1 · p2 minute tak har minute check karo. Har station par ye million steps hain, yahan slow, par chhote periods ke liye sahi.

### Optimal

`start = max(s1, s2)` lo. Uske baad ya usi par wali pehli tanker visit tak round up karo. Phir p2 visits aazmao. p1 ki p2 koodon ke baad p2 wala remainder wahi aa jaata hai, to kuch naya nahi milta.

## Code likho

Input padho, `firstTogether` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tanker-and-cleaners-same-minut-run]]

Time complexity O(p2) per station hai aur extra space O(1) hai.

Aam galti: bhool jaana ki jawab baad wale start se pehle nahi aa sakta.

**Period chhota ho to common term ki khoj chhoti hai: doosre period ka zyada se zyada ek round.**
