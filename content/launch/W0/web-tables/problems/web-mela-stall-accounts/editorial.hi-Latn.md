## Idea

Table ki har row ek jaisa kaam nahi karti. Ek row columns ko naam deti hai. Kuch rows me asli jaankari hoti hai. Ek row unka jod batati hai. Agar sab ek jaisi likhi hon to padhne wala jod ko bhi ek aur jaankari samajh sakta hai, aur stylesheet bhi unme fark nahi kar paati. HTML me har kism ke liye ek wrapper hai.

## Kadam-kadam

**1. Head.** Pehli row ko `<thead>` me lapeto. Andar kuch nahi badalta.

**2. Body.** Chaaron stall ko ek `<tbody>` me lapeto. Wo ek hi group hain, isliye ek wrapper kaafi hai.

**3. Foot.** Total wali row ko beech se kaato aur `</tbody>` ke baad, uske apne hisse me rakho:

```html
<tfoot>
  <tr>
    <th>Total</th>
    <td>1,870</td>
    <td>5,600</td>
  </tr>
</tfoot>
```

`Total` apne paas ke numbers ko naam deta hai, isliye wo `<th>` hai.

**4. Fayda.** Ab CSS `tfoot td` likh kar sirf total ko rang sakti hai. Lambi table print karo to kai browsers head ko har page par dohrate hain. Aur stall aayen to wo body me jaate hain, total sabse neeche hi rehta hai.

## Aam galtiyan

- **Row ko sirf neeche khiskana.** Total aakhir me to aa gaya, par markup ke hisaab se wo ab bhi ek stall hai.
- **`<tfoot>` ko `<tbody>` se pehle likhna.** Browser use phir bhi sabse neeche dikhata hai, isliye page sahi lagta hai. Par file me, aur zyada tar screen readers me, jod jaankari se pehle aa jaata hai.
- **Har row ka apna `<tbody>`.** Kai body rakhna mana nahi hai, par har ek kehti hai "yahan se naya group shuru".

## Poora solution

[[code-tabs]]
