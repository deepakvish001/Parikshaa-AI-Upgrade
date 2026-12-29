**`app/today/page.tsx` badlo** taaki ek dheema number poore page ko na roke. Abhi camp ki screen free beds gine jaane tak `Loading…` dikhati hai. Poore page ke texts waise hi rahenge.

`app/today/page.tsx` badlo. Poore bane page ke texts waise hi rehte hain.

| Hissa | Text | Rule |
|---|---|---|
| Heading aur hall | `The camp in Nashik` aur `Town Hall, Gangapur Road` | Us din kabhi nahi badalte. Pehle visitor se pehle taiyaar hote hain, aur koi visit unhe dobara nahi padhti |
| Greeting | `Welcome, Asha`, cookie `donor` se; cookie na ho to `Welcome, guest` | Ek hi insaan ki hai. Jab tak na aaye: `Welcome` |
| Beds | `6 beds are free` | Har visit par naye sire se gine jaate hain. Tab tak: `Counting the beds…` |

Koi hissa doosre ka intezaar nahi karta. Khaaskar greeting beds ka intezaar nahi karti.

`/api/reads` dikhata hai ki site shuru hone ke baad camp kitni baar padha gaya.

**Example.** Ek guest `/today` kholta hai. Ek pal ke liye page ye dikhata hai, aur phir aakhri line `6 beds are free` ban jaati hai. `/api/meanwhile` wo text deta hai jo us pal page par hai.

```
The camp in Nashik
Town Hall, Gangapur Road
Welcome, guest
Counting the beds…
```
