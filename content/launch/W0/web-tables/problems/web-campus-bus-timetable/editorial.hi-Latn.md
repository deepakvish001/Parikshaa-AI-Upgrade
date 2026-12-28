## Idea

Timetable me ek time akela kuch nahi batata. `12:27` ko do shabd aur chahiye: kaunsi trip, aur kaunsa stop. Hum upar aur baayein dekh kar samajh lete hain. Screen reader unhe tabhi dhoondh paata hai jab wo **header cells** hon. Yaani table ka asli kaam hai apni rows aur columns ko naam dena.

## Kadam-kadam

**1. Dhaancha.** `<table>` me pehle `<caption>`, phir `<thead>`, phir `<tbody>`. Caption table ka naam hai. Wo cells se pehle padha jaata hai, isliye log jaan lete hain ki andar jaana hai ya nahi.

**2. Column headers.** Stops `<thead>` me `<th scope="col">` ban kar baithte hain. `scope="col"` kehta hai: mere neeche sab kuch mera hai.

**3. Row headers.** Trip ka naam bhi header hai, bas wo side me dekhta hai:

```html
<tr>
  <th scope="row">Noon</th>
  <td>12:15</td>
  <td>12:27</td>
  <td>12:45</td>
</tr>
```

Ab beech wala cell aise padha jaata hai: "Noon, Library, 12:27".

**4. Bina bus wala din.** Sunday ko teenon stops ke liye ek hi baat hai, isliye cell bhi ek hi hai. `colspan="3"` use teen cell jitna chauda karta hai:

```html
<tr>
  <th scope="row">Sunday</th>
  <td colspan="3">No bus</td>
</tr>
```

Har row ke columns gino: 1 + 3 ab bhi 4 hai, isliye rows barabar rehti hain.

## Aam galtiyan

- **`<td>` me bold text.** `<strong>Noon</strong>` header jaisa dikhta hai, par wo bas ek mota saada cell hai.
- **Row bharne ke liye khaali cells.** Screen reader har ek par ruk kar "blank" kehta hai. Padhne wala jaan nahi paata ki time chhoot gaya ya bus hi nahi hai.
- **Galat `colspan`.** `2` likhne par aakhri column me chhed reh jaata hai. Kaam karte waqt cells par border lagao, aise chhed turant dikhte hain.
- **Caption ki jagah heading.** Wo table ke paas hai, par uska hissa nahi.

## Poora solution

[[code-tabs]]
