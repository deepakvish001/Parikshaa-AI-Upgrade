## Samasya

**Wo accounts list karo jinka balance apni branch ke median balance se upar hai.**

## Samasya samjho

Yahan do level milte hain: har branch ka ek median, aur har account par ek test. Median saare dikhne wale balances se banta hai, phir har ek se compare hota hai.

> **Note:** Ek bahut ameer account average ko kheench leta hai; median ko nahi. Dono sirf balanced data par milte hain.

## Hal tak pahuncho

**Kyun ye example?** Adyar me 100, 200, 400, 500 hain. Median 300 kisi ka balance nahi, to dikhta hai ki median do accounts ke beech bhi gir sakta hai.

Ise do kadam me banao. Pehla kadam har branch ke balances ko `ROW_NUMBER()` se number deta hai aur `COUNT(*) OVER` se ginta hai. `(n + 1) / 2` aur `(n + 2) / 2` positions rakhkar average lene se har branch ka ek median milta hai. Doosra kadam us chhoti table ko wapas `accounts` se join karta hai.

## Code likho

`branch` se partition karo, warna poore bank ka ek hi median milega. `>` se compare karo, kyunki median ke barabar balance upar nahi hai. Compare bina round kiye median se karo, round sirf dikhane ke liye. Doosra tab running counts se beech ki values nikalta hai.

[[code-tabs]]

## Jaancho aur seekho

Jaancho: ek account wali branch (kuch list nahi hota), median ke barabar bahut saare balances, negative balances aur frozen accounts.

**Time complexity:** branch aur balance par sort, phir join: `O(N log N)`.

**Common mistakes:** poori branch ka `AVG` lena, `>=` likhna, aur NULL balances ko positions lene dena.
