## Samasya

Un transfers ki list banao jinka reference ek exact shape se match nahi karta, aur batao code gayab hai ya galat.

## Samasya samjho

Shape fix hai: `TXN-`, chhe digits, ek capital letter. Case maayne rakhta hai. NULL ya khaali code `missing` hai; baaki har kharab code `malformed`.

## Hal tak pahuncho

SQLite mein do pattern operators hain. `LIKE` English letters ka case ignore karta hai, aur uska `_` koi bhi character le leta hai, isliye woh "digit" nahi bol sakta. `GLOB` case-sensitive hai aur `[0-9]`, `[A-Z]` jaisi character classes samajhta hai.

1. `'TXN-123456a'`. **Kyun ye example?** `LIKE` ise accept kar lega.
2. `'TXN-1ABCDEB'`. **Kyun ye example?** `'TXN-[0-9]*[A-Z]'` jaisa pattern ise accept karta hai, kyunki `*` kitne bhi characters match kar leta hai.
3. NULL reference. **Kyun ye example?** `NULL NOT GLOB ...` unknown hai, isliye `WHERE` row ko chupchaap gira deta hai.

Isliye `[0-9]` class chhe baar likhte hain, har digit ke liye ek, aur NULL ko alag se poochhte hain.

> **Note:** `GLOB` pattern poori value se match hona chahiye, isliye alag length check zaroori nahi.

## Code likho

Row tab rakho jab `reference IS NULL` ho ya pattern match na kare, phir `CASE` se label do. Doosra tareeka tukde check karta hai: length 11, prefix, chhe characters mein koi non-digit nahi (`'*[^0-9]*'`), aur aakhri letter range mein. Is test ko `COALESCE(..., 0)` mein lapeto taaki NULL invalid gine.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein `'TXN-12345'` bahut chhota hai aur `'REF-123456B'` ka prefix galat hai, isliye dono list mein aate hain.

**Time complexity:** ek scan, har row par constant matching: `O(N)`, aur sorting chahiye to `O(N log N)` (yahan primary key se order pehle hi mil jaata hai).

**Aam galtiyan:** case-sensitive code ke liye `LIKE`, `*` ko "digits" samajhna, aur NULL bhool jaana.
