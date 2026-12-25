## Samasya

**Har merchant ke 3 ya zyada failed payments wale har tukde ko time order mein list karo, jahan tukda sirf success se khatam hota hai.**

## Samasya samjho

Order hai `created_at`, phir `txn_id`. Id time ke order mein nahi milti, isliye sirf id se sort karna galat hai, aur ek hi second wali tie id se tootti hai. Pending payments dikhte hi nahi.

> **Note:** NULL status ke liye "ignore karo" aur "run tod do" bilkul alag rules hain. Dhyan se padho kaunsa kaha hai.

## Hal tak pahuncho

Order `F F P F S F` lo. **Kyun ye example?** Isme run ke andar pending row hai aur uske baad success: jawab 3 ka ek run hai, aur aakhri failure akela rehta hai.

Success ko aate hue ginte jao. Do success ke beech ka har failure same running count dekhta hai, isliye `(merchant_id, successes)` island ka naam hai. Ginti har merchant ki alag honi chahiye, warna doosri dukaan ka success aapka run kaat dega.

Run ke sire position se tay hote hain, sabse chhoti aur badi id se nahi. Har row ki position rakho, uska `MIN` aur `MAX` lo, phir join karke dono id padho.

## Code likho

`marked` pending rows hata kar label aur position jodta hai; `runs` failures ko group karta hai; aakhri query naam aur id laati hai. Doosra tab do row numbers ka antar use karta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Chai Adda ka 4 ka ek run hai. Book Nook ka success 2 failures ko 1 se alag karta hai. Gym Bro ke chaaron ek hi second ke hain aur id ke order mein chalte hain.

**Time complexity:** window har merchant ke payments sort karta hai, `O(N log N)`; grouping aur wapas join isse zyada nahi.

**Aam galtiyan:** id se order karna, NULL se run todna, "3 ya zyada" ko `> 3` likhna, aur `PARTITION BY` bhoolna.
