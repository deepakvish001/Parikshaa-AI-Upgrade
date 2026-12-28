## Idea

Path text jaisa dikhta hai, par wo ek jagah tak ka raasta hai. Do alag text ek hi jagah le ja sakte hain, aur do ek jaise dikhne wale alag jagah. Isliye pehle jagah nikaalo, phir uske baare me poochho. `node:path` ke functions ye kaam sirf aksharon se karte hain; disk ko wo kabhi nahi dekhte.

## Ek-ek kadam

**1. Program se shuru karo.** `import.meta.dirname` yahan `tools` hai. Ek kadam upar hostel ka folder hai, aur `photos` usi me hai.

**2. Jagah nikaalo.**

```js
const file = resolve(photos, word);
```

`resolve` waise hi chalta hai jaise tum terminal me chalte ho: `photos` me jao, phir word ke saath aage. Har `..` ek folder upar le jaata hai, aur `/` se shuru hone wala word phir disk ki jad se chalta hai.

**3. Kya wo andar hai?** `photos` ke andar ki har cheez `photos` ke path **aur ek slash** se shuru hoti hai. `sep` wahi slash hai (Windows par wo `\` hai).

**4. Tukde karo.** `extname` aakhri dot se ending leta hai. `basename(file, ending)` ending tabhi hatata hai jab wo bilkul waisi hi likhi ho, isliye use chhote letters me sirf list ke liye badlo.

**5. Raasta dikhao.** `relative(project, file)` pehli jagah se doosri tak ka path hai.

## Aam galtiyan

- **Slash ke bina `startsWith(photos)`.** `photos-old` bhi unhi aksharon se shuru hota hai.
- **Word me `..` dhoondhna.** Isse `fan/../tap/leak.png` bhi mana ho jaata hai, jo `photos` se kabhi bahar nahi gaya. Aur `join` ke saath `/keys/tap.jpg` andar ghus aata hai, `photos/keys/tap.jpg` ban kar: `join` bas jodta hai, jabki `resolve` shuru ke `/` ko nayi shuruaat maanta hai.
- **`split(".")`.** `room.12.jpg` ke teen tukde ho jaate hain, aur doosra tukda ending nahi hai.
- **`relative(".", file)`.** `"."` current folder hai. Jawab tabhi tak sahi hai jab tak program hostel ke folder se shuru hota hai. `resolve("photos", word)` bhi isi tarah current folder ke bharose rehta hai.

## Kaam par

Jo bhi program file ka naam bahar se leta hai use kadam 2 aur 3 chahiye. Inke bina koi visitor `../../passwords.txt` maangta hai aur use mil bhi jaata hai. Ye chhed purana hai, iska apna naam hai (path traversal), aur ye aaj bhi har saal milta hai.

## Poora solution

[[code-tabs]]
