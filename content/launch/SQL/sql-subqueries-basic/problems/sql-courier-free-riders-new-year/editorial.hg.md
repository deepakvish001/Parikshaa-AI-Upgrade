## Samasya

**Woh active riders list karo jinki 31 December ko dono mein se kisi role mein shift nahi hai.**

## Samasya samjho

Hum kuch **gayab** dhoondh rahe hain: aisa rider jiska id busy ids mein nahi hai.

- `rider_id` aur `helper_id`, dono rider ko busy banate hain.
- Sirf 31 December ginte hain.
- Dono columns mein NULL ho sakta hai.

## Hal tak pahuncho

**Busy ids jama karo, list se NULL hatao, phir woh riders rakho jo us list mein `NOT IN` hain.**

Maan lo busy list `(1, NULL)` hai aur hum rider 2 ke baare mein poochhte hain. **Kyun ye example?** `2 NOT IN (1, NULL)` ka matlab `2 <> 1 AND 2 <> NULL` hai. Doosra hissa unknown hai, to poora test kabhi true nahi hota. Ek khaali shift aapka poora result khaali kar degi.

> **Note:** `IN` list mein NULL jhel leta hai, `NOT IN` nahi. Jab column NULL le sakta ho to subquery ke andar `IS NOT NULL` lagao.

## Code likho

Pehla tab do `NOT IN` test lagata hai, har role ke liye ek. Doosra `NOT EXISTS` use karta hai, jo har rider ke liye matching shift dhoondhta hai aur NULL se pareshaan nahi hota.

[[code-tabs]]

## Jaancho aur seekho

Sample mein busy ids 1 aur 2 hain. Riders 3 aur 4 bachte hain. Rider 5 inactive hone se bahar hai.

> **Note:** `shift_date <> '2026-12-31'` wala `LEFT JOIN` yahi cheez nahi hai. Busy rider ki doosre din ki shift wali row phir bhi paas ho jaati hai.

**Time complexity:** `R` riders aur `S` shifts ho to `shifts` scan karke dono lists banti hain, aur har rider ko do tez lookups chahiye: lagbhag `O(S log S + R log S)`. `OR` wala `NOT EXISTS` index ki madad ke bina har rider ke liye us din ki shifts scan kar sakta hai.
