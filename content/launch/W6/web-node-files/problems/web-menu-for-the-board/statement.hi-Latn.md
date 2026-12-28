Har shaam Raju Sarayu hostel ke mess ka menu ek text file me likhte hain, ek line me ek dish: naam, comma, space, daam. Darwaze wale board ko wahi menu doosri shakl me chahiye. **`board.js` poora karo**, taaki

```
node board.js menu.txt board.txt
```

`menu.txt` padhe:

```
Jeera rice, 40
Dal tadka, 35
Tandoori roti, 6
```

aur `board.txt` likhe:

```
Tonight at the mess
Jeera rice: ₹40
Dal tadka: ₹35
Tandoori roti: ₹6
```

Screen par ek line print hoti hai:

```
Dishes on the board: 3
```

**Rules**

- `board.js` ke baad pehla word wo file hai jo padhni hai, doosra wo jo likhni hai. Dono ke naam kuch aur bhi ho sakte hain.
- Menu me khaali line, beech me ho ya end me, dish nahi hai.
- Kuch naam Devanagari me likhe hote hain, jaise `sunday.txt` me. Wo board par waise ke waise pahunchte hain.
- Program chalne ke baad board par yahi menu hota hai, purana kuch nahi. Menu wali file jaisi thi waisi hi rehti hai.

**Node ki do cheezein**, dono `node:fs/promises` se:

- `await readFile(path, "utf8")` file ka poora text deta hai. Disk par sirf bytes hote hain, yaani numbers; `"utf8"` wo niyam hai jo unhe akshar banata hai. Us niyam ke bina file kaisi dikhti hai, ye starter chala kar dekho.
- `await writeFile(path, text, "utf8")` file na ho to bana deta hai, aur usme jo kuch tha us sab ki jagah ye text rakh deta hai. Yahan `"utf8"` chhoda bhi ja sakta hai.

`node:fs` ke `readFileSync` aur `writeFileSync` yahi kaam bina `await` ke karte hain. Yahan dono tareeke sahi hain.
