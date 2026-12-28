Mandi me subah chaar baje se truck aa rahe hain, aur har khareedaar aam ke crates alag order me dekhna chahta hai. **`script.js` likho** taaki list `Sort by` select ke hisaab se chale. Crates `data.js` ke `CRATES` me hain, jis order me wo aaye. Us file ko tum badal nahi sakte.

**List.** `#crates` me har crate ka ek `<li>` hai. Uska text hai naam, ek space aur price, aur price `<strong>` me hai: `Kesar <strong>₹450</strong>`.

**Order.** Select ki id `order` hai. Uske options aur unki values:

- `As they came` (`came`): `CRATES` ka order. Page khulne par yahi chuna hota hai.
- `Price, low to high` (`low`) aur `Price, high to low` (`high`): price se, number ki tarah.
- `Name` (`name`): A se Z tak.

**Same price** wale crates usi order me rehte hain jisme wo aaye, dono price orders me.

Nau ke nau crates shuru me aur har choice ke baad page par hain. Har choice hamesha wahi list deti hai, chahe pehle kuch bhi chuna ho, isliye `As they came` sort ke baad bhi chalta hai.

**Example.** Kesar, Dasheri aur Himsagar isi order me aaye, aur har ek `₹450` ka hai. Low to high me wo Kesar, Dasheri, Himsagar likhe jaate hain, aur high to low me bhi.
