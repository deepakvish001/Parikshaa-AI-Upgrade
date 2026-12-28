## Galat insaan tak pahunchne ke teen raaste

**1. Rakha hua jawab.** `cardOfToday()` ka koi argument nahi tha, isliye uski ek hi key thi aur ek hi jawab: jo pehle aaya uska card. Next.js `"use cache"` wale function ko cookies nahi padhne deta, theek isi wajah se ki uska jawab sabke liye hai. `lib/who.ts` ka variable is pehredaar se bachkar nikal gaya.

**2. Module ka variable.** Sirf cache hatana kaafi nahi. Ek server process ek saath bahut logon ko jawab deta hai, aur module ke variables sabke saajhe hote hain. Asha ki key rakhi jaati hai, uski request kisi cheez ka intezaar karti hai, uske upar Ravi ki key rakh di jaati hai, aur Asha Ravi ki padh leti hai. Akele test karne par ye nahi hota. Jo ek request ka hai wo argument ki tarah ek function se doosre tak jaata hai.

**3. Bahar ke caches.** `cache-control: public` server aur phone ke beech ke har cache ko ijaazat deta hai ki jawab store kare aur usi address par aane wale agle insaan ko de de. Ek insaan ke data ke liye `private, no-store` likho.

## Har key ka ek rakha hua card kyun nahi?

`"use cache"` ke saath `readCard(key)` har insaan ko sahi card deta. Par tab private data us cache me hota hai jo sabke liye bana hai, har insaan ki ek entry, jo shaayad hi do baar kaam aaye. Aur card purana hota hai: aaj ki donation usme nahi.

## Kya rakha ja sakta hai

Maalik ke hisaab se baanto, page ke hisaab se nahi. Camps sabke liye ek hain, isliye unka apna chhota rakha hua function hai. Card har visit par padha jaata hai, aur `<Suspense>` ki wajah se page ka baaki hissa tab tak aa jaata hai.

[[code-tabs]]

## Aisi cheez kaise milti hai

Do logon ke saath test karo, ek ke baad ek, aur ek hi pal me bhi. Ek insaan wale test me ye kabhi nahi dikhti.
