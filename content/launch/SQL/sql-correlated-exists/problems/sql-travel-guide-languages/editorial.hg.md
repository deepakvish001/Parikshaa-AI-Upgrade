## Samasya

Har (tour, guide) pair list karo jisme guide tour ki **saari** languages me kaafi achha hai. Is "for all" wale sawaal ko **relational division** kehte hain.

## Samasya samjho

Ek bhi need adhuri rahi to pair fail. Need tab poori hai jab guide ki **kam se kam ek** skill row me wahi language ho aur `level >= min_level` ho. NULL level ye test kabhi pass nahi karta.

Jis tour ko kuch nahi chahiye, uski koi need fail ho hi nahi sakti, isliye har guide qualify karta hai.

## Hal tak pahuncho

SQL me "for all" nahi hota. Hum ise do negation se bolte hain: **pair rakho agar aisi koi need nahi jiski matching skill na ho.**

- Outer query `CROSS JOIN` se saare candidate pair banati hai.
- Beech wala `NOT EXISTS` is tour ki koi kharab need dhoondta hai.
- Andar wala `NOT EXISTS` batata hai kharab kya hai: koi skill row use poora nahi karti.

**Kyun ye example?** Pehle sample me Bilal ko sirf Russian aati hai. Tour 1 ki French need ki koi matching row nahi, isliye pair hat jaata hai. Tour 2 ke liye kuch missing nahi, to wo rehta hai.

> **Note:** Matches gin kar needs ki ginti se compare karna simple lagta hai, lekin usse 0 needs wale tour kho jaate hain aur re-test rows par galti hoti hai.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Bina needs wala tour, bina skills wala guide, aane wala result aur do baar likhi language check karo.

**Time complexity:** T tours aur G guides ho to hum T·G pair test karte hain. `guide_skills(guide_id, language)` aur `tour_needs(tour_id)` par index ho to har test kuch hi lookups leta hai. Index na ho to har test tables scan karta hai. P pairs ko sort karne me O(P log P) lagta hai.

**For all ka matlab: koi counterexample nahi hai.**
