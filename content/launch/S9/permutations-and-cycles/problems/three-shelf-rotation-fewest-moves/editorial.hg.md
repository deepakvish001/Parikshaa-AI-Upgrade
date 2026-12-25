## Samasya

**Teen parcels wale sabse kam turns batao jinse godown sort ho, ya bolo ki nahi ho sakta.**

```text
Input           Output
7               2
2 3 1 5 6 4 7
```

Length 3 ki do cycles hain aur ek shelf pehle se sahi hai. Teeno cycles odd hain, to (7 - 3) / 2 = 2.

## Samasya samjho

- `p[i]` wo shelf hai jahan shelf `i` wale parcel ko hona chahiye.
- Turn me teeno parcels hilne chahiye.
- Jab turns ka koi silsila kaam na kare to jawab `-1` hai.

> **Note:** Ek turn do swaps ke barabar hai, to zaroori swaps ki ginti even hai ya odd, ye kabhi nahi badalta.

## Hal tak pahuncho

### Example 1: length 4 ki do cycles

8 shelves lo jo 4-4 ki do cycles banati hain. Swaps se sort karne me 3 + 3 = 6 swaps lagte hain. Par koi cycle odd nahi hai, to bound 8 / 2 = 4 turns hai, 3 nahi. Ek turn dono cycles ka kaam jod kar odd tukde chhod sakta hai.

**Kyun ye example?** Yahan swaps ko aadha karne se 3 aata hai jo bahut chhota hai, to ye case sahi ginti ko aasan andaze se alag karta hai.

### Brute force

Saare arrangements level by level search karo, har turn try karke. `n!` arrangements hain, to ye lagbhag 8 shelves tak hi chalta hai.

### Optimal

Permutation ko cycles me todo. Even length ki cycle ko odd swaps chahiye, to agar even cycles ki ginti odd hai to poora permutation odd hai aur turns use kabhi sort nahi kar sakte. Warna odd cycles gino. Goal me `n` cycles hain, sab odd. Ek turn odd cycles ki ginti zyada se zyada 2 badalta hai, aur jab tak koi cycle 1 se lambi hai, theek 2 badhane wala turn hamesha hota hai: lambi odd cycle se do shelves kaato, ya do even cycles se lekar dono ko odd banao. Isliye jawab `(n - odd) / 2` hai.

## Code likho

Input padho, `fewestTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-shelf-rotation-fewest-mo-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: jawab `(n - cycles) / 2` dena, jisme even cycles ki har jodi ka ek extra turn bhool jaata hai.

**Aisi quantity dhoondho jise ek move sirf tay matra me badha sake.**
