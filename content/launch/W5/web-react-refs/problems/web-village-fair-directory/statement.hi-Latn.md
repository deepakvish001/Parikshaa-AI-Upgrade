**`directory.jsx` badlo** taaki **Food** se **Help** tak ke kind buttons mele ke 19 stalls wali scroll list me stall tak le jaayein. Abhi wo kuch nahi karte. Baaki files fixed hain. Naam, texts, class `box` aur har stall ka `StallRow` waise hi rakho.

- **Kisi kind ka button** us kind ke pehle stall par jaata hai, **list abhi jaisi hai usme**: **Start at the other gate** se ulti, ya **Only open now** se chhoti.
- **Wo row** box ke upar wale kinare par hoti hai, turant, dheere khiske bina. List ke ant ke paas box utna aage nahi ja sakta: tab wo apne ant tak scroll hota hai, aur poori row andar hoti hai.
- **Focus us row par hai.** `StallRow` iske liye taiyaar hai: wo apna `li` `ref` ko deta hai.
- **Har press kaam karta hai**, box me kahin aur dekhne ke baad wahi button phir dabao tab bhi.
- **Sirf box scroll hota hai.** Jis screen par poora box dikhta ho, wahan page apni jagah rehta hai.
- Jab tak list me us kind ka koi stall nahi, uska button disabled hai.

**Example.** **Toys** Wooden tops par jaata hai. **Only open now** par tick karo: Wooden tops band hai, isliye **Toys** Paper snakes par jaata hai. **Clay** disabled hai, kyunki mitti ka har stall band hai.
