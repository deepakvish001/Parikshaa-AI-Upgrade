## Idea

Bahar se aaya file ka naam sirf naam nahi, ek **raasta** hai: `..` ek folder upar jaata hai. `path.join("/…/reports/p1", "../p2/blood.txt")` se `/…/reports/p2/blood.txt` banta hai, aur server Asha ko Ravi ki report padha deta hai. Kuch aur dots ke saath wo har wo file padh leta hai jo server khud padh sakta hai, uski settings bhi. Is chhed ko **path traversal** kehte hain.

## Ek-ek kadam

**1. Pehle raasta chalo, phir dekho kahan pahunche.** Naam ko mat parkho. `path.resolve` har `..` ka hisaab karke wo jagah deta hai jahan naam sach me le jaata hai:

```js
const file = path.resolve(folder, name);
return file.startsWith(folder + path.sep) ? file : null;
```

`/etc/hostname` jaisa poora path `resolve` me folder ki jagah hi le leta hai, aur tulna use rok deti hai.

**2. Separator zaroori hai.** `/…/reports/p12/blood.txt` bhi `/…/reports/p1` se shuru hota hai. Ant me `/` ho tabhi wo sach me wahi folder hai, koi padosi nahi jiska naam ek jaisa shuru hota hai. Folder khud bhi isi tarah ruk jaata hai.

**3. Har "nahi" ka ek jawab.** Folder par error `EISDIR` aata hai, aur zero character wale naam par `readFile` error phenkta hai. Poochne wale ke liye ye sab "No such report" hai. Kuch naamon par 403 dene se ajnabiyon ko pata chalta ki kaunsi files hain, aur 500 poochne wale ki galti ko hamari bata deta.

**4. Patients ki files mehmaan hain.** Patient ki bheji `.html` **hamari** site ke page ki tarah khulti, apne scripts aur padhne wale ke login ke saath. `attachment` browser se kehta hai ki use save karo. `nosniff` kehta hai ki hamare `Content-Type` par bharosa karo, content dekh kar koi aur andaza mat lagao.

```js
res.set("X-Content-Type-Options", "nosniff");
res.attachment(path.basename(file)).send(content);
```

`res.attachment` Hindi file ke naam bhi header me sahi likhta hai.

## Aam galtiyan

- **Naam se `../` nikaal dena.** `....//` me se ek naya `../` bach jaata hai. Safai ka khel aap haarte hain; nateeje ki tulna ka nahi.
- **Har `..` ko mana karna.** Phir `x-ray..final.txt` bhi gayi.
- **Ek baar aur decode karna.** Express query ko pehle hi decode kar chuka hai. Jaanch ke baad decode karne wale ne kisi aur naam ko jaancha tha, aur `100%.txt` error par khatam hoti hai.

## Kaam par

`res.sendFile(name, { root: folder })` yahi tulna karta hai aur badi files ko tukdon me bhej sakta hai. Agar shelf par folders ke beech ke links (symlinks) ho sakte hain, to `realpath` ke nateeje ki tulna karo. Sabse achhi database ki list hai: poochne wala report ki id bhejta hai, aur uska path sirf hum jaante hain.

## Poora solution

[[code-tabs]]
