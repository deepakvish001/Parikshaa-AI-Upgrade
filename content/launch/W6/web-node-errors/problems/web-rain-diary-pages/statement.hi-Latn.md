Kalgaon ke mausam post par baarish ki diary me har din ka apna panna hai: mahine ke folder me ek text file. **Program `diary.js` poora karo.** Use do tareekon se bulaya jaata hai:

```
node diary.js new july/14.txt "12 mm, fog till noon"
node diary.js show july/14.txt
```

`new` us text ka panna banata hai aur `written: july/14.txt` print karta hai. `show` panne ka text print karta hai. Dono exit code 0 se khatam hote hain.

Teen failures ki ummeed hai. Har ek **standard error par ek line** print karta hai, aur standard output par kuch nahi:

| Failure | Line | Exit code |
|---|---|---|
| `new`: is naam ka panna ya folder pehle se hai | `already there: july/13.txt` | 3 |
| `show`: aisa koi panna nahi hai | `no such page: july/20.txt` | 4 |
| `show`: wo ek folder hai | `a folder, not a page: july` | 5 |

- Koi doosra chowkidar tumhare program se theek pehle wahi panna likh sakta hai, tumhare dekh lene ke turant baad bhi. Tab uska text rehta hai aur tumhara `already there` hai. Diya hua `other-keeper.js` yahi chowkidar banta hai.
- **Baaki har failure** Node ke apne error ki tarah nikalta hai: uska code standard error par padha ja sakta hai, teeno lines me se koi print nahi hoti, aur exit code 1 hota hai. Examples: `new` aise folder me jo hai hi nahi, ya ek panne ke andar se jaata path: `july/13.txt/noon`.
