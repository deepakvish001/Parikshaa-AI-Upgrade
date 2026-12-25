## Samasya

**Har dawai par zyada se zyada ek coupon lagao taaki bill sabse chhota ho.**

```text
Input              Output
5 2 2 50           240
200 60 90 30 120
```

Half coupon 200 aur 120 par jaate hain, flat 90 aur 60 par. Bachat 100, 60, 50 aur 50 hai, yaani 260, to 500 ka bill 240 ho jaata hai.

## Samasya samjho

- `k` aur `m` batate hain ki har tarah ke kitne coupon hain.
- Flat coupon daam se zyada kabhi nahi bachata.
- Half coupon daam ko 2 se divide karke, neeche round karke, utna bachata hai.

> **Note:** Daam badhne par dono bachat barabar rehti hain ya badhti hain. Isliye coupon ko mehengi dawai par le jaane se nuksaan nahi hota.

## Hal tak pahuncho

### Example 1: ek bahut bada daam aur ek beech ka daam

f = 100, har tarah ka ek coupon, aur daam 1000, 190, 100 lo. Do sabse mehenge 1000 aur 190 hain. Half minus flat 1000 ke liye 400 aur 190 ke liye -5 hai. To 1000 ko half aur 190 ko flat. Bachat 600, aur wo 690 deti hai.

**Kyun ye example?** Isse dikhta hai ki half kise mile, ye farak se tay hota hai, sirf daam ke size se nahi.

### Brute force

Har dawai ke liye no coupon, flat ya half try karo aur counts rakho. Cost lagbhag n times k times m hai, 80000 dawaiyon ke liye bahut slow.

### Optimal

Daam sort karo aur k + m sabse bade rakho. Sabko flat wali bachat do. Kisi ek ko half karne se total `x/2 - min(x, f)` jitna badalta hai. In badlaavon ko sort karo aur sabse bade lo. Itne to lene hi padenge ki k se zyada flat na bachein, uske baad sirf positive wale, m tak.

## Code likho

Input padho, `smallestBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pharmacy-two-kinds-of-coupons-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aadat se sabse mehengi dawaiyon ko half coupon dena. f se thoda upar wale daam par half, flat se kam faayda deta hai.

**Jab do cheezein ek hi jagah ke liye ladein, to ek se shuru karo aur badalne ke faayde par sort karo.**
