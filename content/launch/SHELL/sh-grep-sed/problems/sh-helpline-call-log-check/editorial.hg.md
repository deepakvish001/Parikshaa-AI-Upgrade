## Samasya

**Sirf poori tarah sahi call wali lines rakho, unhe naye roop mein print karo, aur baaki sab lines gino.**

```text
Input                                  Output
05/03/2025 09:15 +91-9876543210 B-12   2025-03-05 09:15 XXXXXX3210 B-12
5/3/2025 09:20 9876543210 B-12         2024-11-21 23:59 XXXXXX5678 F-3
21/11/2024 23:59 07012345678 F-3       bad 1
```

Pehli aur teesri line har rule maanti hain. Doosri mein `5/3/2025` likha hai, jismein digits kam hain, to wo sirf gini jaati hai.

## Samasya samjho

- Har hisse ki shape aur limits fix hain.
- Date se pehle ya ward ke baad kuch nahi ho sakta.
- Phone ke sirf aakhri chaar digits dikhte hain.

> **Note:** `-E` mein `+` ka khaas matlab hai, isliye country code `\+91-` likhte hain.

## Hal tak pahuncho

### Example 1: Ek call

`09/08/2026 18:05 08123456789 D-7` lo. Din, mahina aur saal fit hain. Ghanta `18` `[01][0-9]` mein aata hai. Shuru ka `0` optional prefix hai, phir `8` se das digits shuru hote hain. Result `2026-08-09 18:05 XXXXXX6789 D-7` hai.

**Kyun ye example?** Ismein optional prefix aata hai, jo aasani se galat ho jaata hai.

### Brute force

Loop har line ko chaar hisson mein kaatkar numbers ek ek karke mila sakta hai. Code lamba hota hai, aur bash arithmetic mein `08` jaise numbers dikkat dete hain.

### Optimal

Chhote naam wale tukdon se ek pattern banao: day, month, clock. Number ki limit digit shapes ke beech choice hai. Dono siron ko anchor karo. Pattern `sed -En` ko `p` flag ke saath do taaki sirf good lines groups se banakar print hon; `sed` nau groups deta hai, to zaroorat par hi bracket lagao. Wahi pattern `grep -Evc` ko do taaki baaki gin le, aur dono kabhi alag na bolein.

## Code likho

Input padho, `check_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: `[0-3][0-9]` ya `[0-2][0-9]` jaisi classes likhna, jo `39` ya `29` ko andar aane deti hain, ya `$` bhoolna.

**Ek sateek pattern, print aur count dono ke liye.**
