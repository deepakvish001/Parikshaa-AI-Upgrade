Auto tumhe dukaan tak laata hai aur bahar wait karta hai. Wait ka paisa lagta hai, par is page ka meter hamesha ₹0 dikhata hai. **Component `WaitingFare` se wait ginvao, file `waiting-fare.jsx` me.** Baaki files fixed hain. Labels aur ids `charge` aur `waited` waise hi rakho.

- Jab tak auto wait karta hai, har poora minute **₹2** jodta hai, ya **₹3** jab Night rate par tick ho. `#charge` jod dikhata hai: `₹6`. `#waited` minutes dikhata hai: `0 minutes`, `1 minute`, `3 minutes`.
- Rate beech me badal sakta hai. Jo minute gin liye gaye unka daam wahi rehta hai. Baad ka har minute wo rate leta hai jo us minute ke poora hone par tick hai.
- **Stop waiting** dono numbers ko rok deta hai. Ruka hua time nahi ginta. **Start waiting** wahin se aage badhta hai jahan wo ruke the.
- **New ride** wapas `₹0` aur `0 minutes` kar deta hai, aur auto wait nahi kar raha hota. Night rate jaisa hai waisa rehta hai.

**Page ki apni ek ghadi hai.** Wo ruki rehti hai, aur uske buttons use poore minutes aage badhate hain. `setInterval`, `setTimeout` aur `Date` usi ke saath chalte hain.

**Example.** Start waiting dabao, phir 1 minute later: `₹2` aur `1 minute`. 1 minute later do baar aur dabao: `₹6` aur `3 minutes`.
