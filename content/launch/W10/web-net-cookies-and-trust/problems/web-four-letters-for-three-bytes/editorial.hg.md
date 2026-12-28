## Samasya

**Bytes ko 64 surakshit letters mein likho, aur unhe wapas padho.**

```text
Input        Output
3            "UHJheWVy"
E "Prayer"   "VGVhIDQ="
E "Tea 4"    "Go"
D "R28="
```

`Tea 4` ke aakhri do bytes 16 bits hain. Do zero bits se wo 18 bante hain, isliye teen letters, aur chauthi jagah `=` bharta hai.

## Samasya samjho

- Text pehle hi bytes ban chuka hai; uske characters se ab matlab nahi.
- Code ek tihai badhta hai: har 3 bytes ke 4 letters.
- `=` sirf ant mein aata hai aur usme koi bit nahi hota.

> **Note:** Ye tumhe chhoti pictures ke `data:` links mein, mail attachments mein aur `Authorization` header mein milta hai. Ye encoding hai, taala nahi: koi bhi ise wapas padh sakta hai. Links mein aksar `-` aur `_` wala doosra roop chalta hai. RFC 4648 dekho.

## Hal tak pahuncho

### Example 1: do bytes

Bytes 77 aur 97 hain: `01001101 01100001`. Do zero jodne par tukde `010011`, `010110`, `000100` hain, yaani 19, 22, 4. Letters `T`, `W`, `E` hain, aur code `TWE=` hai. Wapas: 18 bits, aur sirf pehle 16 gine jaate hain.

**Kyun ye example?** Beech wale tukde mein dono bytes ke bits hain, aur aakhri mein jode gaye zero.

### Brute force

Saare bits 0 aur 1 ki ek string mein jodo aur uske aage se kaato. Idea sahi hai, par har baar lambi bachi string copy ho sakti hai.

### Optimal

Ek group ek number mein aa jaata hai: `a * 65536 + b * 256 + c`. Use 18, 12, 6 aur 0 se right shift karo aur har baar 6 bits rakho. Missing byte 0 gina jaata hai. `k` bytes wala group `k + 1` letters dikhata hai aur phir `=`. Wapas padhne ke liye chaar letters se wahi number banao aur letters ki ginti se ek kam bytes lo.

## Code likho

Input padho, `toCode, fromCode` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `=` ki jagah wale zeros ko bhi bytes bana dena. Phir text ke ant mein na dikhne wale characters aa jaate hain.

**Bits wahi, kaat nayi: ek baar mein 8 ki jagah 6.**
