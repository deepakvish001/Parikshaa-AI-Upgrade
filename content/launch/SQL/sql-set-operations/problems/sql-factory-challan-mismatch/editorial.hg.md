## Samasya

**Store register ko supplier statements se dono directions mein compare karo aur bachi hui copies batao.**

## Samasya samjho

- Ek line matlab 3 values `supplier_id`, `challan_no`, `qty`.
- Copies matter karti hain. 1 ke saamne 3 copies hon to 2 bachti hain.
- NULL quantity NULL quantity se match hoti hai.

## Hal tak pahuncho

**Kyun ye example?** Store mein ek line 3 baar hai aur statement mein 1 baar. `store EXCEPT statement` kuch nahi deta, kyunki line doosri taraf maujood hai. 2 extra copies gum ho jaati hain.

`EXCEPT` jawab deta hai "ye line hai ya nahi?". Humein chahiye "kitni baar?". **To har store line ko +1 aur har statement line ko -1 do, `UNION ALL` se stack karo, aur har line ka jod lo.** Jod 0 matlab line ki jodi ban gayi. Positive jod store mein bacha hai, negative statement mein.

> **Note:** `GROUP BY` saari NULL quantities ko ek group mein rakhta hai, aur yahi NULL rule humein chahiye.

## Code likho

Ek CTE dono sides stack karta hai, `HAVING` balanced lines hata deta hai, aur `ABS` copies ki ginti deta hai. Doosra tab `ROW_NUMBER` se copies number karta hai, taaki `EXCEPT` unhe alag pehchaan sake.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein `CH-101` ka jod 1 - 1 = 0 hai aur wo gayab ho jaata hai. `CH-102` 2 groups deta hai, kyunki 25 aur 30 alag lines hain.

**Time complexity:** dono tables ek baar padhi aur group hoti hain, `s` store lines aur `t` statement lines ke liye lagbhag `O((s + t) log(s + t))`. `NOT EXISTS` wale style ko `O(s · t)` se bachne ke liye index chahiye.

> **Note:** Do taraf ke comparison ko ek repeated lines wala test aur ek NULL wala test chahiye.
