Meena Ma'am ke office ki lambi screen par unka tuition page adhoora dikhta hai: footer beech me latakta hai, aur `Join batch` ke button teen alag oonchai par khade hain. **`style.css` me layout poora karo.** HTML pakka hai.

**Footer**

`.page` ke andar sab kuch hai: `.top`, `.content` aur `.foot`.

- Jab content screen se chhota ho, page bilkul screen jitna lamba hai, aur `.foot` uske neeche wale kinare par khatam hota hai.
- Jab content screen se lamba ho, `.foot` aakhri card ke baad aata hai. Wo kabhi kisi card ko nahi dhakta.
- Ye har screen par sahi rehta hai, text wrap ho tab bhi.

**Buttons**

- Har `.batch` me `.join` button sabse neeche hai, card ke neeche wale kinare se `20px` upar (card ki apni padding). Saath-saath khade cards pehle se barabar lambe hain.
- Heading, time aur note upar saath-saath rehte hain.
- Button aur uske upar wale text ke beech kam se kam `16px` jagah hai, sabse lambe note ke neeche bhi aur `.batch-seats` line ke neeche bhi.
- Button utna hi chauda rehta hai jitna uske words ko chahiye, left par.

Jaise: `1024px` chaudi aur `900px` oonchi screen par teenon button ek line par khade hain aur footer `900px` par khatam hota hai. `375px` chaude aur `640px` oonche phone par footer teesre card ke baad aata hai.
