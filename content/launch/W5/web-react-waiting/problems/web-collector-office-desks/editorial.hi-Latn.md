## Idea

Error boundary ek deewar hai. Uske neeche jo throw karta hai uski jagah message aa jaata hai, aur bahar ka sab waisa hi rehta hai. Isliye do sawaal is page ko tay karte hain: **deewar ke andar kya hai**, aur **use phir se kya shuru karta hai**.

## Kadam dar kadam

**1. Boundary.** `getDerivedStateFromError` throw ko state banata hai, aur `render` message ya children chunta hai. Yahan wo dono failures pakadta hai: `use` fail hue promise ka error throw karta hai, aur `PaperRows` toota paper banate waqt throw karta hai.

**2. Andar sirf papers.** Heading aur note bahar hain. Jab React children ko hataata hai, unka rakha hua sab chala jaata hai, isliye andar wala note apna text kho deta.

**3. Naya sawaal.** Promise ek district aur ek attempt ka hota hai:

```tsx
const answer = useMemo(() => askDesk(desk.id, district), [desk.id, district, attempt]);
```

Jo promise fail ho gaya wo hamesha failed rehta hai. Try again ko naya banana hai, aur `attempt` badhane se sirf isi desk ke liye ye ho jaata hai.

**4. Nayi boundary.** `failed: true` apne aap nahi hat-ta. District aur attempt se bani `key` React ko doosri boundary deti hai, saaf state ke saath, aur desk phir wait karti hai. Key boundary par hai, desk par nahi, isliye note bacha rehta hai.

## Ek aur tareeka

Effect me load karo aur state me `waiting`, `failed` ya papers rakho. Isse answer ka error sambhal jaata hai, par toota paper nahi: wo drawing ke waqt toot-ta hai, jab answer theek se aa chuka hota hai. Boundary phir bhi chahiye.

## Aam galtiyan

- **`failed` hataana par promise wahi rakhna.** Wahi error turant wapas aata hai.
- **Poore office ka ek attempt number.** Har desk phir load hoti hai, aur khule papers band ho jaate hain.
- **JSX ke around `try` aur `catch`.** Children baad me draw hote hain, isliye wahan kuch pakda nahi jaata.
- **District bhool jaana.** Naya district load ho jaata hai, par purana message use chhupa deta hai.

## Poora solution

[[code-tabs]]
