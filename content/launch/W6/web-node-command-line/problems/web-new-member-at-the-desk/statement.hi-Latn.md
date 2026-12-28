Library ki desk par clerk naye members ke card banata hai. `join.js` poochhta aur print karta hai, par jo bhi bolo maan leta hai. **`join.js` poora karo.** Wo ye chaar sawaal poochhta hai, isi order me aur bilkul inhi words me, har ek ke end me ek space:

| Sawaal | Sahi jawab |
|---|---|
| `Name: ` | khaali nahi |
| `Village: ` | khaali nahi |
| `Phone: ` | poore das digits, beech me kuch nahi |
| `Print the card? (y/n) ` | `y` ya `Y` par card print hota hai, baaki kisi par nahi |

Jawab ke aas-paas ke space nahi ginte. Galat naam, gaon ya phone par wo aapke apne words me batata hai ki kya galat hai, aur **wahi sawaal phir poochhta hai**, jitni baar zaroorat ho. Sawaal ke words, jaise `Phone: `, sirf wahin aate hain jahan sawaal poochha jaaye, shikayat me nahi.

Haan ke baad **standard output** par card hota hai aur kuch nahi, aur exit code **0**:

```
MEMBER CARD
Meera Kumari, Rampur
Phone 98765 43210
```

Phone aise print hota hai: paanch digits, ek space, paanch digits. **Saare sawaal aur shikayatein standard error par jaati hain**, taaki `node join.js >> cards.txt` file me sirf card jode.

**Card nahi:** aakhri jawab haan na ho, ya chaaron sawaalon ke jawab se pehle input khatam ho jaaye, to standard error par aapke apne words me ek line aur aati hai, standard output khaali rehta hai, aur exit code **1** hota hai.

Jaldi me clerk saare jawab poochhe jaane se **pehle** type kar deta hai, ya unhe file me rakhta hai, ek line me ek: `node join.js < answers.txt`. Tab bhi har jawab agle sawaal ka hi hota hai.
