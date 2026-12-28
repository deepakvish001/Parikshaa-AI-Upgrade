Handloom fair ki site par weavers ka ek corner hai: `/weavers`, `/weavers/dyes` aur `/weavers/looms`. In sab pages par ek chhota menu aur ek field "Question for the weavers" hai. Log likhna shuru karte hain, kuch dekhne ke liye `Dyes` par click karte hain, aur unka sawaal gayab. Links sahi hain, wo site ko naye sire se load nahi karte.

Teeno pages apna-apna menu aur apni-apni field laate hain: `app/weavers` ki files dekho.

**Aisa karo ki corner ke teeno pages me ghoomne par sawaal bana rahe.** Menu aur field ek hi jagah likhe hon, teen baar nahi.

- Tum teeno pages badal sakte ho aur nayi files bana sakte ho. Baaki sab read-only hai.
- Corner ke har page par menu (`<nav>`, jisme `aria-label="Weavers' corner"` aur teen links hain) ek baar, field ek baar, aur page ka apna `<main>` apni heading ke saath ek baar dikhe.
- Site ka upar wala hissa, jisme fair ka naam hai, abhi ki tarah ek hi baar ho.
- Home page `/` par corner ka menu aur field nahi dikhte.

**Example.** `/weavers` par `Does indigo fade?` likho aur `Dyes` par click karo. Heading ab `Dyes` hai, aur field me ab bhi `Does indigo fade?` hai. `Looms` par jaane ke baad bhi yahi hota hai, aur wapas aane par bhi.

Visitor corner se bahar chala jaaye to sawaal ja sakta hai.
