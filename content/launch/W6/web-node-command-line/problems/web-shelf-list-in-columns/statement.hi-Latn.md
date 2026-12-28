Reading room apni kitabon ki list deewar par lagata hai. Ek line me ek kitab type hoti hai: title, author, copies aur pages, beech me `;`. **`shelf.js` poora karo** taaki list padhne layak bane. `node shelf.js books.txt` standard output par ye print karta hai:

```
Title         Author            Copies  Pages
Godan         Munshi Premchand       3    328
Malgudi Days  R. K. Narayan         12    264
Tamas         Bhisham Sahni          1    312
Raag Darbari  Shrilal Shukla         2    335
```

**Table**

- Pehle headings, phir kitabein file ke order me.
- Column apni sabse lambi value jitna chauda hai, heading bhi gino. Columns ke beech **do space** hain.
- `Title` aur `Author` left se shuru hote hain; `Copies` aur `Pages` right par khatam.
- Koi kitab nahi: sirf headings.

**Input** wo file hai jiska naam diya, ya standard input jab `-` ho ya koi naam na ho. Line ke end Windows wale, `\r\n`, ho sakte hain. Field ke aas-paas ke space aur khaali lines nahi ginte.

**Line skip hoti hai** agar usme theek chaar fields nahi, koi field khaali hai, ya copies ya pages digits wala poora number nahi. Table me uska koi nishaan nahi, width me bhi nahi.

**Standard output sirf table ke liye hai:** `node shelf.js books.txt > wall.txt` printer par jaata hai. Standard error par har skip hui line aati hai, file me uske number (yahan khaali lines bhi ginti hain) aur text ke saath, aur end me hamesha total:

```
line 3 skipped: Tamas; Bhisham Sahni
books: 2, skipped: 1
```

**Exit code:** kuch skip nahi hua to **0**, table bani par lines skip hui to **3**. File padhi na ja sake: standard error par `cannot read old.txt`, aur kahin kuch nahi, aur **1**.
