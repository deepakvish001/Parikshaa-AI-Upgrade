## Idea

`key` React ke liye ek hi sawaal ka jawab hai: ye purani rows me se kaun si hai? Tick aur words row ke fields me rehte hain, isliye row jahan jaati hai wo bhi wahin jaate hain. To achchi key gift ki apni hoti hai, kabhi nahi badalti, aur kisi doosre gift ki nahi hoti.

## Kadam dar kadam

**1. Har option ko parkho.**

- jagah: upar ek gift aate hi har gift ki badal jaati hai
- guest: Sharma family teen baar aati hai
- guest aur gift saath me: usi family ke do silver coins hain
- `gift.id`: ek baar diya gaya, kabhi nahi badla

**2. Har gift ki ek row.** `map` jo return karta hai usme sabse baahar `GiftRow` hai, isliye key wahin lagti hai:

```jsx
{gifts.map((gift) => (
  <GiftRow key={gift.id} gift={gift} />
))}
```

`key` React ke liye ek note hai. `GiftRow` ko wo prop ki tarah nahi milti, aur use chahiye bhi nahi.

**3. Ginti** usi array se aati hai: `{gifts.length}`.

## Aam galtiyan

- **`key={index}`.** Next gift ke baad number 104 jagah 0 par hai aur use 103 ke liye likhe words mil jaate hain. Bina key ke bhi React yahi karta hai.
- **`key={gift.guest}`.** Do rows ka ek hi naam. React purani row unme se pehli ko de deta hai, isliye coin ke words cooker ke paas aa jaate hain, aur ek purani row page par reh bhi sakti hai.
- **Guest aur gift jod kar.** Doosre coin ke din tak chalta hai. Data me id hai to wahi lo.
- **`gifts.length - index`.** Jo list sirf upar badhti hai uske liye chalaak hai. List ulti karo, aur har row ki key phir se alag hai.

## Poora solution

[[code-tabs]]
