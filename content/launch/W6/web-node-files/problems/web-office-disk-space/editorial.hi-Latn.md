## Idea

Folder me files aur folders hote hain, aur unme se har folder me phir files aur folders. Kitne level hain ye pehle se pata nahi, isliye loop ke andar kitne bhi loop likho, kam pad sakte hain. Jo function khud ko call karta hai uske utne hi level hote hain jitne disk ke.

## Ek-ek kadam

**1. Ek folder.** `sizeOf(folder)` wahan ki har cheez par chalta hai. File apna size jodti hai. Folder wo jodta hai jo `sizeOf` uske liye deta hai. Khaali folder par safar khud ruk jaata hai: dekhne ko kuch nahi, isliye 0.

**2. Poochho ki cheez kya hai.** `{ withFileTypes: true }` ke saath `readdir` naamon ki jagah entries deta hai, aur har entry ke paas `name` aur `isDirectory()` hota hai. Isse har folder ka ek `stat` bachta hai.

**3. Poochho ki kitni badi hai.** `stat` size ko disk ke apne notes se padhta hai aur file kabhi nahi kholta. 2 GB ki film ke baare me bhi utni hi jaldi pata chalta hai jitni ek note ke.

**4. Upar ka level.** Wahan ke har folder ke liye ek call, phir ek `sort`. Naam tabhi faisla karte hain jab bytes barabar hon, yaani farq 0 ho:

```js
list.sort((a, b) => b.bytes - a.bytes || (a.name < b.name ? -1 : 1));
```

## Chhota raasta

`readdir(folder, { recursive: true })` khud neeche tak chalta hai aur har path deta hai, jaise `mess/october`. Phir ek hi loop kaafi hai. Par us list me folders bhi hain, isliye jodne se pehle `isFile()` poochho.

## Aam galtiyan

- **`text.length`.** Ye JavaScript ke characters ginta hai. `₹1800` me wo 5 hain aur bytes 7.
- **Folders ka size jodna.** Wo jagah disk ko naamon ki list ke liye chahiye, aur har computer par alag hoti hai.
- **Naam me dot.** `old.txt` folder ho sakta hai. Ye sirf disk jaanti hai.
- **`Promise.all` ke andar `total += await …`.** JavaScript pehle purana `total` padhta hai, phir wait karta hai. Sabne 0 padha tha, aur jo aakhir me khatam hota hai wo baaki sab ko mita deta hai. Pehle number lao, phir ek hi kadam me jodo, ya har call apna number return kare aur tum list ko jodo.

## Kaam par

Backup, search aur build tools sab folders me aise hi chalte hain. Wo ek aur baat ka dhyan rakhte hain: jo link upar ke kisi folder par wapas le jaaye wo unhe hamesha gol ghumata rahega, isliye wo links ke peeche nahi jaate.

## Poora solution

[[code-tabs]]
