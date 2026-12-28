Phati kitabein ek dibbe me padi rehti hain jab tak koi unhe theek na kare. **`repairs.js` poora karo**, wo tool jo hisaab rakhta hai, **aur `package.json` bhi**. Usage ka text aur ek shuruaati `list` pehle se hai.

| Call | Kya karta aur print karta hai |
|---|---|
| `add "Godan" --by Meera` | Ek kitab likhta hai: `Added 1: Godan`. `--urgent` ke saath wo urgent hai |
| `list` | Jo kitabein done nahi, file ke order me ek line me ek: `1 Godan (Meera)`, ya `2 Tamas (Ravi) URGENT` |
| `list --all` | Done wali bhi, end me ` done` ke saath: `2 Tamas (Ravi) URGENT done` |
| `done 2` | Nishaan lagata hai: `Done 2: Tamas` |
| `--help` | `USAGE` print karta hai |

Khaali list kuch print nahi karti. `--` ke baad title dash se shuru ho sakta hai: `add --by Ravi -- "-2 Degrees"`.

| Exit code | Kab |
|---|---|
| **0** | Sab theek hua |
| **1** | Kaam ho nahi saka: is id ki kitab nahi, wo pehle hi done hai, ya `repairs.json` JSON nahi hai |
| **2** | Galat bulaya: command nahi ya anjaan; aisa option jo **is** command ka nahi; `--by` nahi; title ya id theek ek nahi; id poora number nahi |

1 aur 2 par standard error ko aapke apne words me ek line milti hai, standard output ko kuch nahi, aur `repairs.json` **bilkul** waisi hi rehti hai.

**Do runs ke beech** sab `repairs.json` me rehta hai. File abhi nahi hai to list khaali hai. Uska roop:

```json
{"nextId": 2, "repairs": [{"id": 1, "title": "Godan", "by": "Meera", "urgent": false, "done": false}]}
```

Nayi kitab ko `nextId` milta hai, jo phir 1 badhta hai. Purani kitabein kabhi-kabhi file se kaat di jaati hain, aur koi id dobara use nahi hoti.

**Command ki tarah:** `package.json` me `bin` `repairs.js` ko `repairs` naam deta hai, aur file ki pehli line `#!/usr/bin/env node` hai.
