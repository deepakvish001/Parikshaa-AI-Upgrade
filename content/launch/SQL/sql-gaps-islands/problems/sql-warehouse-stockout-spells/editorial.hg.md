## Samasya

**Kabhi kabhi hui stock ginti se har woh daur list karo jab item out of stock tha, jaisa report date par pata tha.**

## Samasya samjho

Bina ginti wale din pichhli state rakhte hain, isliye saare dinon ka calendar chahiye hi nahi. Badlav ki dates kaafi hain.

> **Note:** "Is date tak" ka matlab hai ki baad ki rows abhi exist hi nahi karti. Kisi bhi window function se pehle unhe hatao, warna future ka restock khule spell ko band kar dega.

## Hal tak pahuncho

Gintiyan 0, 0, NULL, 25, 0 lo. **Kyun ye example?** Isme dobara zero hai, chhooti hui ginti hai aur ek spell jo band nahi hota.

Doosra zero kuch nahi badalta, aur NULL row koi jaankari nahi. Bachi har ginti ko pichhli se milao aur sirf palatne wali rows rakho. Jo bacha woh baari baari hai: out, in, out, in. Isliye "out" ke baad wali row hi uska restock hai, aur `LEAD` use padh leta hai. Agli row nahi matlab spell khula hai.

Dono lengths alag hain. Band spell `restocked_on - out_from` hai, kyunki restock wala din out ka din nahi. Khule spell mein report date shamil hai, isliye 1 jodo.

## Code likho

`seen` filter aur flag karta hai, `changes` palatne wali rows rakh kar aage dekhta hai. Doosra tab stock wali rows ke running count se spells ko label karta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Toor Dal 5 December ko khatam hota hai aur uski dobara ginti nahi hoti. Isliye 10 wali report date par spell khula hai, 6 din.

**Time complexity:** har item ki gintiyon ko sort karna, `O(N log N)`, phir ek pass.

**Aam galtiyan:** NULL ko zero samajhna, dinon ki jagah zero rows ginna, future ki gintiyan use karna, aur khule spell ka ek extra din bhoolna ya use report date ke alawa kahin khatam karna.
