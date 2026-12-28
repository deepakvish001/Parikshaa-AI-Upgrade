Annual day par teen singers ek hi mic baantte hain. Parde ke peeche helpers ek log dekhkar kaam karte hain, aur jo helper jaldi kar de wo show bigaad deta hai. Page khud sahi hai, par log nahi. **`stage.tsx` aur `singer-spot.tsx` theek karo taaki backstage log me bilkul yahi lines, isi order me aayen.** Baaki files fixed hain; `say(line)` ek line likhta hai. Page ke texts, ids aur classes waise hi rahenge.

| Kya hota hai | Log me nayi lines |
|---|---|
| Stage khulta hai, page khulne par bhi | `Asha stands on the mark` |
| | `Curtain opens` |
| | `Asha takes the mic` |
| | `Volume 3` |
| Asha ke baad Bikram chuna jaata hai | `Asha leaves the mark` |
| | `Bikram stands on the mark` |
| | `Asha gives the mic back` |
| | `Bikram takes the mic` |
| Volume 4 ho jaata hai | `Volume 4` |
| Bikram ke gaate hue stage band hota hai | `Curtain closes` |
| | `Bikram leaves the mark` |
| | `Bikram gives the mic back` |

- Naam aur volume hamesha usi pal ke hote hain. Dobara khulne wala stage aakhri chune hue singer aur volume se shuru hota hai.
- Aur kuch bhi line nahi likhta: na clap, na us singer ka naam jo pehle se stage par hai, na 5 par Louder, na 1 par Softer.
- **Clear the log** helpers ka hai. Wo log khaali karta hai aur stage ko nahi chhoota.

Type error ke saath Submit pass nahi hota.

**Example.** Page kholo, Clear the log dabao, phir Louder, phir Clap. Log me ek hi line hai, `Volume 4`.
