## Idea

Table ek grid hai, aur yahan wo chaar column chaudi hai. Ek cell is grid me ek se zyada jagah le sakta hai: `rowspan` use neeche failata hai, `colspan` daayein. Jo jagah usne le li, wo bhar gayi, isliye uske liye koi aur cell nahi likha jaata. Poora kaam ginti ka hai: har row me jagahon ka jod chaar hona chahiye.

## Kadam-kadam

**1. Monday.** Date do rows dhakti hai, isliye doosri row seedha session se shuru hoti hai:

```html
<tr>
  <th scope="row" rowspan="2">Mon 9 March</th>
  <th scope="row">Morning</th>
  <td>Physics</td>
  <td>Maths</td>
</tr>
<tr>
  <th scope="row">Afternoon</th>
  <td>Hindi</td>
  <td>Biology</td>
</tr>
```

Doosri row gino: 1 jagah upar wali date ki, phir 3 cells. Ho gaye 4.

**2. Tuesday.** Date 3 rows leti hai. Beech wali row me 1 jagah upar se, 1 session, aur `colspan="2"` wala `No exam`. Phir se 4.

**3. Wednesday.** Date, phir `colspan="3"` wala ek cell. 1 + 3 hua 4.

**4. Headers.** `rowspan` wali date par `scope="row"` un sab rows ke liye chalta hai jinhe wo dhakti hai. Isliye `Drawing` Tuesday, Evening aur Hall 2 ka hai, chahe date do row upar likhi ho.

## Aam galtiyan

- **Date ke neeche khaali cell.** Wo jagah pehle hi bhari hai, isliye khaali cell poori row ko ek column daayein dhakel deta hai.
- **Chhota `rowspan`.** Agli row khisak kar dates ke neeche aa jaati hai.
- **Bada `colspan`.** Browser chupchaap paanchva column jod deta hai; chhota ho to chhed reh jaata hai.

## Poora solution

[[code-tabs]]
