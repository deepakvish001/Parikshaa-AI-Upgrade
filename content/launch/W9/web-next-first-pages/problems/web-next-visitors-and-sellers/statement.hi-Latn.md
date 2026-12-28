Handloom fair ki ek hi site par do tarah ke log aate hain. Visitors `/` aur `/stalls` dekhte hain. Sellers ko `/booking` aur `/rules` chahiye, aur wahan unhe visitors ka menu nahi chahiye.

Visitors ka hissa taiyaar hai: folder `app/(visitors)` ko example ki tarah padho. Sellers ke pages `app/(sellers)` me hain, par unka abhi koi menu nahi, aur rules bilkul saade dikhte hain.

**1. Sellers ke pages ko unka apna menu do.** `/booking` aur `/rules` par ek `<nav>` ho, `aria-label="For sellers"` ke saath, aur teen links: `Book a stall` ka `/booking`, `Rules` ka `/rules`, `Visitors' side` ka `/`. Inke beech ghoomne par site naye sire se load nahi honi chahiye. Menu ek hi baar likho, ek nayi file me. Kisi page par doosri taraf ke menu ke links nahi dikhte, siwaay us ek link ke jo us paar le jaata hai.

**2. Rule card poora karo**, rules ke page ke paas rakhi `rule-card.tsx` aur `rule-card.module.css` me. Har card `<article>` hi rahe aur use mile

- background `rgb(226, 240, 233)`
- left border, `6px solid rgb(31, 107, 84)`

Doosre pages ke cards apne rang me rehte hain, tab bhi jab koi `/rules` se link ke zariye wahan aaye. `/rules/rule-card` koi page nahi hai.

**Example.** `/rules` par menu "For sellers" ke neeche teen hare cards hain. `Visitors' side` par click karne se home page aata hai, menu "For visitors" aur apne safed card "Today at the fair" ke saath.

`app/globals.css` me menu ke liye `side-nav` naam ki class hai. Chaho to use karo.
