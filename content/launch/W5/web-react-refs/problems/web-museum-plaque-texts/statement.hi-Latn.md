Is museum me har plaque ka text teen lines tak rehta hai. Abhi lambi kahani kat jaati hai aur baaki koi padh nahi sakta. **`plaque.jsx` badlo** taaki kata hua text khul sake. Baaki files fixed hain. Ids aur classes waise hi rakho; class `held` text ko teen lines tak rakhti hai.

- **Button sirf jahan zaroorat ho.** Text apni teen lines me nahi aata to plaque par `Read all` button hai. Poora text dikh raha hai to koi button nahi.
- **Page ke saath chalta hai.** Page patla ya chauda ho, ya koi **Large text** dabaye, to jo plaque ab nahi aata use button milta hai, aur jo ab aa jaata hai uska button hat jaata hai.
- **Read all** poora text dikhata hai. Tab button `Show less` kehta hai aur plaque ko phir band karta hai. `aria-expanded` khule plaque par `true` hai aur band par `false`.
- **Khula plaque khula rehta hai** aur `Show less` bhi, page ke saath kuch bhi ho. Band hone ke baad wo phir pehle rule par chalta hai.

Har plaque apne aap khulta aur band hota hai.

**Example.** 1100 px chaude page par Boat lamp aur Seed jar par `Read all` hai, aur Spice scale par button nahi. 360 px par Spice scale ko bhi milta hai. Goat bell ko kabhi nahi chahiye.
