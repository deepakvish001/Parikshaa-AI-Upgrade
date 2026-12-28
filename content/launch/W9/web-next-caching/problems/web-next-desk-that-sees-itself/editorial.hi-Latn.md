## Rakha hua jawab jise dhoondha ja sake

`unstable_cache(readCamps, ["all-camps"], { tags: ["camps"] })` aisa function deta hai jo kitaab se ek baar poochhta hai aur phir rakha hua jawab deta rehta hai. Beech wali list uski key ka hissa hai, aur call ke arguments bhi. Tags baad ke liye hain: tag na ho to koi nahi keh sakta ki ye jawab purana ho gaya.

## Pehle apna badlav

`revalidateTag("camps", "max")` ka matlab hai: purana hai, par naya aane tak dikha sakte ho. Visitors ke liye ye theek hai. Jisne abhi **Move** dabaya use lagta hai ki kuch save hi nahi hua, aur wo phir se karta hai.

`updateTag("camps")` isi ke liye bana hai. Wo rakhi hui list phenk deta hai. Action ke jawab me hi naye wale ke saath bana page hota hai, aur agle visitor ko bhi wahi milta hai. Ye sirf server actions me chalta hai, kyunki wahin koi apne badlav ka intezaar kar raha hota hai. Route handler yahi `revalidateTag(tag, { expire: 0 })` se karta hai.

## Path ka matlab

`revalidatePath` site ki jagah se chalta hai, data se nahi:

| Call | Kya dobara banta hai |
|---|---|
| `revalidatePath("/")` | sirf home page |
| `revalidatePath("/desk")` | sirf desk ka page |
| `revalidatePath("/", "layout")` | root layout aur uske neeche ka har page |

Helpline root layout me hai. Har page build ke waqt usi ke saath bana tha, isliye har rakhe hue page me number hai. Un sab tak sirf teesra call pahunchta hai.

[[code-tabs]]

## Zaroorat se zyada nahi

Har badlav ke baad `revalidatePath("/", "layout")` bhi sahi hota, par fizool: list ki ek line ke liye poori site naye sire se banti hai. Tag data ka naam leta hai, wo jahan bhi dikhe. Data ke liye tag use karo, aur path us cheez ke liye jo ek jagah ki hai, jaise layout.
