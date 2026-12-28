## Idea

Text ki line ek hi disha me chalti hai: shuru se ant tak. Baarish ke record me do dishayen hain. Aap pooch sakte ho "Wednesday ko kya hua?" aur row me aage badho, ya "sabse zyada baarish kis din hui?" aur column me neeche jao. Jis jaankari se dono tarah ke sawaal pooche ja saken, wo table hai.

## Kadam-kadam

**1. Dabba.** Heading ke neeche `<table>` aur `</table>` likho. Sab kuch inke beech me aata hai.

**2. Ek line, ek row.** Har purani line ek `<tr>` banti hai. Chhah lines, chhah rows.

**3. Ek baat, ek cell.** Line ko dash par kaato. Pehli row columns ko naam deti hai, isliye uske cells `<th>` hain:

```html
<tr>
  <th>Day</th>
  <th>Rain (mm)</th>
  <th>Sky</th>
</tr>
```

Din ki jaankari saade cells me jaati hai:

```html
<tr>
  <td>Monday</td>
  <td>12</td>
  <td>Cloudy</td>
</tr>
```

"Column" aapko kahin likhna nahi padta. Browser har row ka doosra cell uthakar ek ke neeche ek rakh deta hai, isliye har row me cells ki ginti barabar honi chahiye.

**4. Safai.** Purani lines hata do, warna page wahi hafta do baar batata hai.

## Aam galtiyan

- **Saade cell me bold text.** `<td><strong>Day</strong></td>` header jaisa dikhta hai, par hai nahi. Screen reader usse column ka naam nahi bata sakta.
- **Poori line ek hi cell me.** Tab column ek hi bachta hai aur kuch bhi seedh me nahi aata.
- **Sookhe din ka khaali cell.** `0` ek naap hai. Khaali cell ek sawaal hai.

## Poora solution

[[code-tabs]]
