> **Farhan, science teacher, Sharma Classes se**
>
> Tuesday 10 November, evening batch ke baad: main roll 7 chunta hoon, "Homework not done" likhta hoon, **Call the parents** par tick karta hoon aur **Save remark** dabata hoon. Page kehta hai "Saved for roll 7", aur list me sabse upar nayi line aati hai jisme date aur roll number hai, aur kuch nahi. Na words, na tick. Maine dobara likha, chhota karke: doosri khaali line. Peter ka Monday wala remark, jis din diary is server par aayi, ab bhi apne words ke saath hai. Office me Lata isi page par marks likhti hai, aur wo sahi aate hain.

**Pata lagao kyun, aur theek karo.** Yahan din `2026-11-10` hai.

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `POST /api/remarks/7`, body `{"text": "Homework not done", "call": true}` | `201` aur `{"id": 3, "date": "2026-11-10", "roll": 7, "text": "Homework not done", "call": true}` |
| `GET /api/remarks` | `200` aur saare remarks, sabse naya pehle |
| `PUT /api/marks/7`, body `{"marks": 19}` | `200` aur `{"roll": 7, "name": "Ritu Saxena", "marks": 19}` |
| `GET /api/students` | `200` aur students, roll number ke hisaab se, har ek upar jaisa |

- Text aur tick na bhi hon to chalega: tab wo `""` aur `false` hain. Matlab ye ki notebook dekh li gayi.
- Marks 0 se 25 tak ka poora number hai, warna `400`.
- Aisa roll number jo kisi ka nahi: `404`.
- Jo body JSON nahi hai: `400` aur `{"error": "The body is not JSON"}`, remarks ke liye bhi aur marks ke liye bhi.
- Har mana karne ka jawab `{"error": "..."}` hai, aur kuch save nahi hota.
- Log me har request ki ek line hai, mana ki hui ki bhi: `POST /api/remarks/7 201`.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
