Dadi aaj raat ki kahani tablet par padhti hain, bade letters me ya night paper par. Page chalta hai, par tools par har tap saare 8 paragraphs phir se draw karta hai. Upar ki patti unhe `Paragraphs drawn` me ginti hai. **`reading-page.tsx` badlo taaki tools se koi paragraph draw na ho.** Baaki files fixed hain.

- **Smaller letters**, **Larger letters** aur **Night paper** se `Paragraphs drawn` waisa hi rehta hai.
- **Khula hua meaning khula rehta hai** jab size ya paper badalta hai. Jo button dabaya tha, focus usi par rehta hai.
- Dotted word par tap uska meaning kholta ya band karta hai. Isse wahi ek paragraph draw hota hai.

Baaki sab abhi jaisa hi chalta hai:

- `#paper` tools aur kahani ke charon taraf hai. Uspar class `size-1` se `size-5` tak hoti hai, shuru me `size-2`, aur night paper par `night` bhi.
- Tools kahani ke upar bhi hain aur neeche bhi. Dono chalte hain aur hamesha ek hi baat kehte hain: `.size-now` me `Size 2 of 5`, aur **Night paper** par `aria-pressed`.
- Size 1 par **Smaller letters** par `aria-disabled="true"` hota hai aur wo kuch nahi karta. Size 5 par yahi **Larger letters** ke saath hota hai.

Texts, labels, classes aur ids waise hi rakho. Type error ke saath Submit pass nahi hota.

**Example.** `gale` ka meaning kholo, **Count from here** dabao, phir **Larger letters**. Dono tools `Size 3 of 5` kehte hain, meaning ab bhi khula hai, aur patti kehti hai `Paragraphs drawn: 0`.
