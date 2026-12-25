## Samasya

**16 November ke liye un sab ki list do jo absent mark nahi hain, bina mark wale students samet.**

## Samasya samjho

SQL mein condition ke teen jawab hote hain: true, false aur unknown. NULL ke saath har comparison unknown hota hai, aur `WHERE` sirf true wali rows rakhta hai.

> **Note:** `status <> 'A'` ka matlab "`A` ke alawa sab kuch" nahi hai. Ye har NULL ko bhi kho deta hai, bina kisi warning ke.

## Hal tak pahuncho

Har tarah ke status ko dekho. `P` aur `L` `status <> 'A'` paas karte hain. `A` fail hota hai. NULL unknown deta hai, isliye `OR status IS NULL` jodte hain.

Date wala test dono taraf lagna chahiye, isliye dono status test brackets mein rehte hain.

**Kyun ye example?** Brackets chhod do toh 17 November ki bina mark wali row bhi aa jaati hai.

## Code likho

Baaki tabs `COALESCE(status, '') <> 'A'` aur SQLite ka `status IS NOT 'A'` use karte hain, jo NULL ko ek aam value maanta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein roll number 1 aur 3 aate hain. Roll 2 absent hai, aur aakhri do rows doosre din ki hain.

**Time complexity:** primary key `att_date` se shuru hoti hai, isliye SQLite seedha us din par pahunchkar sirf uski `m` rows padh sakta hai, wo bhi `roll_no` ke kram mein: `O(log n + m)`. Index ke bina saari `n` rows scan aur sort karni padti.

**Aam galtiyan:** NULL bhoolna, sirf `P` rakhna (aur `L` kho dena), aur brackets na lagana.

**Jab bhi `<>` likho, poochho ki NULL ka kya hona chahiye.**
