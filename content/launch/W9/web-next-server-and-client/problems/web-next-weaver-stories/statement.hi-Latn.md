Fair ki site har weaver ki kahani sunati hai. Phone par teen kahaniyan ek ke neeche ek rakho to page lamba ho jaata hai, isliye har kahani ek fold ke peeche honi chahiye: naam dikhe, aur dabane par kahani khule. Naam pehle se buttons hain, par abhi kuch karte nahi aur saari kahaniyan saamne hain.

**Fold poora karo**, `components/fold.tsx` aur `app/page.tsx` me.

- Shuru me saari kahaniyan band hain: wo dikhti nahi.
- Naam dabane par us weaver ki kahani khulti hai, agli baar dabane par band hoti hai. Har fold apne aap chalta hai, aur kai ek saath khule reh sakte hain.
- Button par `aria-expanded` ho: kahani khuli ho to `true`, warna `false`. Button apne `<h2>` ke andar hi rahe, aur uska text sirf naam ho.
- **Server jo HTML bhejta hai usme har kahani ho, band wali bhi.** Search engines wahi HTML padhte hain, aur fair chahta hai ki uske weavers mil jaayein.

`components/weaver-story.tsx` ek kahani laata aur banata hai. Use badal nahi sakte, aur wo sirf server par chalta hai: agar use lene wali koi file browser me jaati hai to `lib/stories.ts` build rok deti hai. Fold ko press sunna hai, isliye wo client component hai.

**Example.** `Shakuntala Meshram` dabao: `She learned tussar from her aunt in Bhandara, at the age of eleven.` dikhne lagta hai, aur baaki do band rehti hain.

`fold-button` class `aria-expanded` dekhkar + ya − banati hai.
