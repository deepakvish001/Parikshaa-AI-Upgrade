## Samasya

**Har student ki class aur naam dikhao, class ke hisaab se, aur class ke andar naam A se Z.**

## Samasya samjho

Table ki rows kisi pakke order mein nahi hoti. Order chahiye to humein maangna padta hai.

> **Note:** `ORDER BY` ke bina database rows kisi bhi order mein de sakta hai, chahe aaj ka result sorted dikhe.

Hum do column dikhate hain, `class_no` aur `name`, aur har row dikhate hain. Kuch hatana ya jodna nahi hai, isliye same naam wale dono students rehte hain.

## Hal tak pahuncho

Socho haath se answer sheets kaise lagate ho. Pehle har class ka alag pile banta hai. Phir har pile ko naam se sort karte ho.

Class 7 ke Kabir aur Ravi, aur class 6 ka Dev lo. **Kyun ye example?** Isme dono rules lagte hain: Dev class ki wajah se pehle aata hai, aur Kabir naam ki wajah se Ravi se pehle.

SQL yahi kaam `ORDER BY` mein do column se karta hai. Pehla column main rule hai. Doosra tabhi lagta hai jab pehla barabar ho. Isliye column ka order matter karta hai: `name, class_no` poore school ko naam se sort kar dega.

## Code likho

Dono column chuno, phir pehle `class_no` se aur uske baad `name` se sort karo. Dono chhote se bade jaate hain, jo default hai, isliye koi extra word nahi chahiye.

[[code-tabs]]

## Jaancho aur seekho

Sample par class 6 se Asha aur Dev aate hain, phir class 7 se Kabir aur Ravi.

**Time complexity:** saari rows padhna `O(n)` hai aur sort karna `O(n log n)`, to total `O(n log n)`. (`class_no`, `name`) par index ho to sort bach sakta hai.

**Common mistakes:** naam ko pehle likhna, sirf class se sort karna, ya maan lena ki admission number naam ke order mein hai.
