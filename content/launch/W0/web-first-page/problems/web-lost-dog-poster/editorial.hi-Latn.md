## Idea

Opening tag kehta hai "yahan se". Closing tag kehta hai "yahan tak". Doosra na ho to browser ko andaaza lagana padta hai ki ant kahan hai, aur aksar uska andaaza hota hai "kabhi nahi". Isliye ek `</h1>` ke na hone se poora poster laal ho gaya.

## Kadam-kadam

**1. Heading.** `<h1>` ke baad ka sab kuch heading ke andar tha. Naam ke theek baad `</h1>` lagate hi laal patti wahin khatam ho jaati hai.

**2. Collar.** Peela nishaan agli lines me bhi chalta gaya. Browser khule hue `<strong>` ko yaad rakhta hai aur har naye paragraph me use phir khol deta hai. `collar` ke baad ek `</strong>` use har jagah rok deta hai.

**3. Ulajha hua joda.** Yahan dono closing tags the, par ulajhe hue:

```html
<p>Open till <strong>9 at night</p></strong>
```

Bada dibba band ho raha hai jab uske andar ka chhota dibba abhi khula hai. Sahi order aaine jaisa hai: `<p>`, `<strong>`, text, `</strong>`, `</p>`. Jo tag doosre ke andar ho, use **nested** kehte hain.

## Browser khud theek kar deta hai, to fikar kyun?

Is baar andaaza sahi nikla, aur page theek dikha. Lambe page me yahi galti ek poora hissa galat dibbe me daal sakti hai. Tab rang asli galti se bahut door bigadta hai, aur aap ek ghanta dhoondhte rehte ho. Saaf file ka ek hi matlab hota hai.

## Aam galtiyan

- **`</strong>` ki jagah dobara `<strong>`.** Doosra tag ek aur dibba kholta hai; band kuch nahi hota.
- **Aadat se line ke ant me band karna.** Tab poora vaakya zaroori ban jaata hai, yaani kuch bhi zaroori nahi rehta.
- **Sirf page dekhna.** Kuch galat dikhe to wo aakhri jagah dhoondho jo sahi dikhti hai. Galti aksar uske theek baad hoti hai.

## Poora solution

[[code-tabs]]
