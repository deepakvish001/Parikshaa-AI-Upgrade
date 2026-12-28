## Idea

Web page ek text file hai. Browser use upar se neeche padhta hai, par shabdon ka matlab nahi samajhta. Uske liye `Munna Tea Stall` chai ke daam se zyada zaroori nahi hai. File me Enter dabane se bhi kuch nahi hota: tags ke bina sab ek saath chipak jaata hai.

Isliye hum text par nishaan lagate hain. Tags ka ek joda batata hai ki beech ka text **kya hai**: ye main heading hai, ye paragraph hai. Apne dono tags ke saath text ko **element** kehte hain.

## Kadam-kadam

**1. Heading.** `<h1>` kholta hai, `</h1>` band karta hai. Browser us text ko bada karta hai aur use apni alag line deta hai. Ek page me aam taur par ek hi `<h1>` hota hai: poora page kis baare me hai.

**2. Paragraphs.** Board ki har line ek alag baat hai, isliye har ek ko apna joda milta hai:

```html
<p>We are closed on Monday.</p>
```

**3. Roop.** Peela rang aur dashed line doosri file `style.css` se aate hain. Wo batati hai ki `<h1>` ya `<p>` kaisa dikhe. Pehle wo aisa nahi kar paati thi, kyunki rangne ke liye koi heading thi hi nahi.

## Aam galtiyan

- **Closing tag me slash nahi.** Ant me `<p>` likhne se kuch band nahi hota. Ek aur paragraph khul jaata hai, aur wo khaali hota hai.
- **Ulti taraf jhuka slash.** `<\p>` tag nahi hai. Browser use page par saade aksharon ki tarah chhaap deta hai.
- **Sab ke liye ek hi joda.** Ek `<p>` matlab ek paragraph, isliye lines phir bhi chipki rehti hain.
- **`<h1>` sirf isliye ki wo bada hai.** Tag batata hai ki text kya hai, uska size nahi. Screen readers, yaani wo programs jo drishtiheen logon ko page padh kar sunate hain, headings se hi raasta dhoondhte hain.

## Poora solution

[[code-tabs]]
