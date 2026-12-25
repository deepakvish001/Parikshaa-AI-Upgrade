## Samasya

**Har entry ke student ko teeno scores ke jod ke saath dikhao.**

Pehle sample me `Anu` ke 5, 3 aur 2 points hain, to total 10 hai.

## Samasya samjho

Teeno scores ek hi row me saath saath pade hain. Isliye row ke aar paar jodna hai, table me upar se neeche nahi. Negative `relay` score penalty hai aur total ghata deta hai. Har entry ki apni row aati hai.

> **Note:** `+` ek row ke andar columns jodta hai. `SUM` alag tool hai jo kai rows ko jodkar ek banata hai; yahan uski zarurat nahi.

## Hal tak pahuncho

Ek row haath se karo: teeno numbers lo aur jodo. Phir wahi jod column ke naam se likho, aur SQL use har row par dohraata hai.

**Kyun ye example?** `Dev` lo jiske 5, 3 aur relay me -2 hain. Total 6 hai, 8 nahi. Isse dikhta hai ki penalty ko jaisi hai waisi hi jodna hai.

## Code likho

`student` select karo, phir `sprint + jump + relay AS total_points`. `AS` ke baad wala naam naye column ka label hai. Doosra tab do step me jodta hai, query ke andar query se, jo course me kaafi aage aata hai.

[[code-tabs]]

## Jaancho aur seekho

Saare zero wali entry 0 deti hai. `Kiran` naam ke do students, barabar total ke saath, dono rehte hain.

**Time complexity:** `results` ka ek scan, `n` entries ke liye `O(n)`. Sorting nahi hai, aur index se fayda nahi kyunki har row padhni hi hai.

**Yaad rakho:** row ke aar paar `+` lagao; phir result ko naam do.
