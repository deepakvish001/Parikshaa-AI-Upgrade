## Samasya

**Har outer container ke liye andar nested har cheez ka khali wazan aur saaman jodo.**

## Samasya samjho

Containers `parent_id` se trees banate hain, aur gehraai fixed nahi hai. Wazan do jagah hai: har box ka tare, aur har content line ka apna wazan.

> **Note:** Yahan do alag grain milte hain: har box ki ek row aur har box ki kai lines. Laparwahi se join karo to tare har line par dobara jud jaata hai.

## Hal tak pahuncho

**Kyun ye example?** Pehla sample do level gehra hai, to sirf seedhe bachche jodna kaafi nahi, aur usmein do outer containers hain jinhe alag rakhna hai.

Pehle har `(root_id, container_id)` jodi banao: har outer container khud ke saath, phir bachche jodte jao, `root_id` saath lekar.

Phir join se pehle `contents` ko **har container ki ek row** bana do. Tab har box ek baar aata hai aur uska tare ek hi baar ginta hai.

Khali box ki wahan row nahi hoti, isliye `LEFT JOIN` aur `COALESCE` lagao, warna uska tare gayab ho jaata hai.

Loop wale records ka kya? Walk sirf outer containers se shuru hoti hai. Har box ka ek hi parent hai, to loop wala box kabhi root se nahi mil sakta, aur recursion bina extra guard ke khatam hoti hai.

## Code likho

`boxes_inside` jodiyon ki ginti minus ek hai. `COUNT(*) - COUNT(unit_weight_g)` bina tole lines ginta hai.

[[code-tabs]]

Doosra tab tare rows aur saaman rows ko `UNION ALL` se ek ke neeche ek rakh kar jodta hai, jisse bhi multiply nahi hota.

## Jaancho aur seekho

Khali outer container, teen lines wala box, gehri chain, NULL wazan, barabar totals aur loop check karo.

**Time complexity:** `B` containers, gehraai `d` aur `L` lines ho to walk zyada se zyada `B * d` rows banati hai; lines group karna `O(L log L)` hai, aur joins keys par hain.

**Pehle "many" wali taraf aggregate karo, phir walk aur join karo.**
