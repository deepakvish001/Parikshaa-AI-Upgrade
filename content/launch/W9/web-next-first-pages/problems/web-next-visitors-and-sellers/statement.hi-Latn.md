**Sellers ke pages (`/booking`, `/rules`, folder `app/(sellers)`) ko apna menu do aur rule cards style karo.** `app/(visitors)` (`/`, `/stalls`) ka taiyaar hissa example hai. Sellers ko uska menu nahi chahiye.

**1. Sellers ke pages ko unka apna menu do.** `/booking` aur `/rules` par ek `<nav>` ho, `aria-label="For sellers"` ke saath, aur teen links: `Book a stall` ka `/booking`, `Rules` ka `/rules`, `Visitors' side` ka `/`. Inke beech ghoomne par site naye sire se load nahi honi chahiye. Menu ek hi baar, nayi file me likho. Doosri taraf ke menu ke links us ek aar-paar link ke siwa nahi dikhte.

**2. Rule card poora karo**, rules ke page ke paas rakhi `rule-card.tsx` aur `rule-card.module.css` me. Har card `<article>` hi rahe aur use mile

- background `rgb(226, 240, 233)`
- left border, `6px solid rgb(31, 107, 84)`

Doosre pages ke cards apne rang me rahein, `/rules` se link se aane par bhi. `/rules/rule-card` koi page nahi hai.

**Example.** `/rules` par menu "For sellers" ke neeche teen hare cards hain. `Visitors' side` par click karne se home page aata hai, menu "For visitors" aur apne safed card "Today at the fair" ke saath.

`app/globals.css` me menu ke liye `side-nav` naam ki class hai. Chaho to use karo.
