Pahadi posts apni baarish inches me likhte hain. Head office ko millimetres chahiye, ek chhoti packed file me. Book lambi hai, isliye wo behti hui guzarti hai aur kabhi poori memory me nahi hoti. **`book.js` me `InMillimetres` aur `pack` poore karo.**

**`InMillimetres`** ek Transform stream hai. Book ke bytes andar jaate hain, nayi lines bahar aati hain.

- `rain.js` me `toMillimetres(line)` diya hua hai. Use **ek poori line** chahiye, bina line end ke, aur wo nayi line deta hai, ya cancelled din ke liye `null`, jo chhod diya jaata hai.
- Khaali lines bhi chhod di jaati hain. Bahar aane wali har line `\n` par khatam hoti hai.
- Andar aane wale tukde kahin se bhi kate hote hain, akshar ke beech se bhi: kuch naam Hindi me hain.
- Aakhri line me ho sakta hai `\n` na ho. Wo phir bhi ginti hai.

**`pack(source, target)`** stream `source` ko `InMillimetres` se guzaarta hai, gzip se pack karta hai aur file `target` likhta hai. Uska promise tab fulfil hota hai jab file poori ho. Raaste ki koi stream fail ho, to wo usi stream ke error ke saath reject hota hai.

**Example.** `node main.js lines book.txt` dikhata hai ki `InMillimetres` kya deta hai, 16 bytes ke tukdon se (aakhri number se ye badalta hai):

```
2026-07-14 Devgaon 31.8
2026-07-14 Tapoli 10.2
2026-07-15 Tapoli 50.8
```

`node main.js pack book.txt` in lines ko `book.gz` me pack karta hai, use turant kholta hai aur `book.gz: gzip, 3 lines` print karta hai, phir lines.
