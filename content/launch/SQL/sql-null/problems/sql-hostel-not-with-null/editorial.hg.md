## Samasya

**Har us resident ko pass do jiske blocked hone ka saboot nahi hai.**

Sample me Asha aur Bela pass hoti hain. Divya aur Esha ki ek ek value gayab hai, par doosri value pehle hi limit paar kar chuki hai.

## Samasya samjho

SQL ke teen jawab hote hain: sach, jhooth aur anjaan. NULL se tulna anjaan hoti hai.

- `true OR unknown` sach hai.
- `false OR unknown` anjaan hai.
- `NOT unknown` anjaan hai.

> **Note:** `WHERE NOT (blocked)` "baaki sab" nahi lautata. Woh sirf woh rows lautata hai jahan block wali jaanch pakka jhooth ho.

## Hal tak pahuncho

Ek resident lo jiski fees 100 aur warnings NULL hai.

**Kyun ye example?** Block wali jaanch `false OR unknown` hai, jo anjaan hai, isliye `NOT` ke baad bhi anjaan rehti hai aur uska pass bina wajah chala jata hai.

Warden ka niyam kehta hai ki khali jagah kabhi block nahi karti. Dono columns me khali ko 0 ginna yahi kehta hai, kyunki 0 har limit ke andar hai.

Phir niyam ko dhyan se palto: "500 se zyada ya kam se kam 3" ka ulta hai "zyada se zyada 500 **aur** 3 se kam".

## Code likho

Jama karne ke liye pehla tab sahi hai: koi `NOT` nahi, bas do seedhi limit. Doosra tab niyam ko waisa hi rakhta hai aur `IS NOT TRUE` poochhta hai, jo jhooth aur anjaan dono maanta hai. Teesra har khali jagah ko `IS NULL` se sambhalta hai.

[[code-tabs]]

## Jaancho aur seekho

500 aur 501, 2 aur 3 warnings, negative fees, aur dono NULL wali row test karo. Khali table par koi row nahi aati.

**Time complexity:** table ka ek scan, `O(n)`; primary key ke kram me alag sort nahi chahiye.
