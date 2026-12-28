## Idea

Grid apne items ek ke baad ek rakhta hai, aur apne aap **kabhi peeche mudkar nahi dekhta**. Jab badi photo row ki bachi jagah me nahi aati, wo agli row me chali jaati hai, aur jo cells usne chhode wo khaali reh jaate hain. Ek shabd ye niyam badal deta hai: `dense`. Ab grid har photo ke liye phir se top left se dekhna shuru karta hai.

## Kadam-kadam

**1. Columns aur rows.** Phone ke liye do columns. Wall ko kitni rows chahiye hume nahi pata, isliye hum ginte nahi. Bas itna batate hain ki grid jo row khud banaye wo kitni oonchi ho:

```css
.wall {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 180px;
  gap: 16px;
}
```

**2. Badi photos.** `big` chaudi bhi hai aur oonchi bhi, isliye wo dono rules me hai:

```css
.wide,
.big { grid-column: span 2; }

.tall,
.big { grid-row: span 2; }
```

`tall` photo 180 + 16 + 180 = 376 px oonchi hoti hai, kyunki beech ka gap bhi uske andar aata hai.

**3. Khaali jagah dekho.** 4 columns me Saturday ka wheel aur balloon seller pehle 3 columns le lete hain. Puppet show ko 2 chahiye, isliye wo neeche chala jaata hai. Bangle stall HTML me uske baad hai, isliye wo wapas upar nahi ja sakta, aur top right kona khaali rehta hai.

**4. Use bharo.** `.wall` me ek line jodo:

```css
.wall { grid-auto-flow: dense; }
```

Bangle stall upar kone me chala jaata hai, aur ek chhoti photo agli khaali jagah bhar deti hai. 640 px se hum sirf columns ki ginti badalte hain:

```css
@media (min-width: 640px) {
  .wall { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
```

`dense` jaadu nahi hai. Khaali jagah tabhi bharti hai jab baad me koi itni chhoti photo ho. In walls me chhoti photos kaafi hain.

## Iski keemat: jo order dikhta hai wo HTML ka order nahi

Wall par bangle stall puppet show se upar hai. HTML me wo uske baad aata hai. Screen reader aur Tab key ab bhi HTML ke order me chalte hain. Isliye `dense` **sirf un cheezon ke liye use karo jinka order maayne nahi rakhta**, jaise ye photos. Buttons, links, form fields, numbered steps ya date wali news ke liye kabhi nahi: focus page par idhar-udhar koodega, aur steps galat order me padhe jaayenge.

## Aam galtiyan

- **`dense` nahi lagaya.** Size aur columns sahi hain, par walls me khaali jagah hai aur wo lambi ho jaati hain.
- **Photos ko haath se rakhna.** Chauthi photo par `grid-area: 1 / 4` Saturday ki wall par sahi lagta hai. Sunday ki wall me doosri photos doosre order me hain, aur wahan sab bigad jaata hai.
- **Rows ginna.** `grid-template-rows: repeat(4, 180px)` sirf pehli 4 rows ko oonchai deta hai. Phone par wall ko 8 chahiye, aur baaki rows 180 px oonchi nahi hoti. Laptop par Sunday ki wall ko sirf 3 chahiye, aur neeche ek khaali row reh jaati hai.
- **Phone par `wide` aur `big` ko ek column dena.** Phone me 2 columns hain, aur task kehta hai ki ye photos dono leti hain.

## Poora solution

[[code-tabs]]
