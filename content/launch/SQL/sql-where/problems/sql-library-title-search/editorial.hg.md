## Samasya

**Un kitaabon ki list do jinke title mein `data` hai aur shelf code `CS-` ke baad theek do characters ka hai.**

## Samasya samjho

`LIKE` text ko ek pattern se milata hai. Isme do wildcard hain, baaki har character apna hi matlab rakhta hai.

- `%` kitne bhi characters se match karta hai, zero se bhi.
- `_` theek ek character se match karta hai.

> **Note:** SQLite mein `LIKE` English akshron ka chhota-bada hona nahi dekhta, isliye `DATA` aur `data` dono match hote hain.

## Hal tak pahuncho

Shabd title mein kahin bhi ho sakta hai, isliye uske pehle aur baad mein kuch bhi aane dete hain: `'%data%'`.

Shelf code ki lambai tay hai. `'CS-%'` toh `CS-104` ko bhi le lega, isliye har character ke liye ek underscore likhte hain: `'CS-__'`.

**Kyun ye example?** `CS-21` wali `metadata basics` match hoti hai kyunki shabd ek lambe shabd ke andar hai, jabki `CS-123` wali `Data Two` nahi hoti, kyunki uska code ek character zyada lamba hai.

Dono shartein sach honi chahiye, isliye unhe `AND` se jodte hain.

## Code likho

Doosra tab yahi kaam prefix pattern aur length check se karta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein kitaab 1 aur 3 dono test paas karti hain. Kitaab 2 title par aur kitaab 4 shelf par fail hoti hai.

**Time complexity:** `%` se shuru hone wala pattern `title` ke index ka use nahi kar sakta, isliye har row ek baar padhi jaati hai: scan ke liye `O(n)`, aur `k` matches ko `book_id` se sort karne ke liye `O(k log k)` (primary key ka kram ise muft bhi bana sakta hai).

**Aam galtiyan:** `'data%'` (sirf shabd se shuru hone wale title), `'%data %'` (space ek asli character hai), aur `_` ki jagah `%`.

**"Yahan kuch bhi" ke liye `%` aur "yahan ek character" ke liye `_` use karo.**
