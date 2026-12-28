Reading room apni kitabon ki list deewar par lagata hai. File ki har line ek kitab hai: title, author, copies aur pages, beech me `;`. **`shelf.js` poora karo** taaki `node shelf.js books.txt` standard output par ye print kare:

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

**Line skip hoti hai** agar usme theek chaar fields nahi, koi field khaali hai, ya copies ya pages digits wala poora number nahi. Table ya width me uska koi nishaan nahi.

**Standard output sirf table ke liye hai:** `node shelf.js books.txt > wall.txt` printer par jaata hai. Standard error par har skip hui line, file me uska number (yahan khaali lines bhi gino) aur text, aur end me hamesha total:

```
line 3 skipped: Tamas; Bhisham Sahni
books: 2, skipped: 1
```

**Exit code:** **0**, ya lines skip hui to **3**. File padhi na ja sake: standard error par sirf `cannot read old.txt`, aur **1**.
