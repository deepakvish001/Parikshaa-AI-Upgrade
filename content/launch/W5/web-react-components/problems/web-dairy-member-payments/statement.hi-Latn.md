Gaon ki ek milk cooperative mahine me ek baar apne members ko paise deti hai. Page bana hua hai, par kuch chalta nahi. **`payments.tsx` me ise chalao.** Baaki files fixed hain. Table, uski classes aur texts waise hi rakho; `members` jaisa hai waisa hi rahe.

**Sorting.** Buttons `Name`, `Litres` aur `Amount` rows ko sort karte hain, pehle ascending; usi button ko agli baar dabane par direction ulat jaati hai. Sort hue `th` par `aria-sort` hai (`ascending` ya `descending`), baaki par nahi. Names me capital letters se fark nahi padta. Barabar rows dono directions me `members` jaise order me rehti hain.

**Chunna**

- `Village` ek gaon dikhata hai ya sab. Jo chuna gaya wo chuna rehta hai, na dikhe ya rows khisken tab bhi.
- Do members ka naam ek hi hai, isliye har checkbox ka naam `Sunita Patil, Wadi` jaisa hai.
- `Choose all shown` sirf dikh rahi, unpaid rows ko dekhta hai. Sab chune: checked. Kuch: na checked na khaali, browser ka `:indeterminate`. Koi nahi: unchecked. Sab chune hon to dabane par sab chhoot jaate hain; warna sab chun liye jaate hain.
- `#sum` har chune hue ko ginta hai, dikhe ya na dikhe: `No one chosen`, `1 member chosen, ₹8,775`, `2 members chosen, ₹60,060`.

**`Pay chosen`** har chune hue ko paise deta hai, aur phir koi chuna nahi rehta. Paid row me `Paid` likha hai aur class `paid` hai; uska checkbox `disabled` hai. Dikh rahi sab rows paid hon to `Choose all shown` `disabled` aur unchecked hai. Koi chuna na ho to `Pay chosen` par `aria-disabled="true"` hai aur wo kuch nahi karta; wo kabhi `disabled` nahi hota, isliye focus usi par rehta hai.

Type error ke saath Submit pass nahi hota.

**Example.** Ramesh Jadhav ko chuno, Wadi dikhao aur `Choose all shown` dabao: `4 members chosen, ₹95,610`. Sab villages dikhao: 8 me se 4 checked hain, aur upar wala box indeterminate hai.
