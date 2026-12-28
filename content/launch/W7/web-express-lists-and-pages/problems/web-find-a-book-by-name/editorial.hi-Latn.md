## Idea

Search har kitab se poocha gaya haan-ya-na ka sawaal hai: kya isme ye text hai? Dono taraf ek jaisi dikhein to sawaal aasaan hai. Isliye **buyer ka likha ek baar saaf karo, har title ko usi tarah saaf karo, phir saade text ko saade text se compare karo**.

## Ek-ek kadam

**1. Likha hua saaf karo.** `q` shayad ho hi na, isliye use default do. Phone ke keyboard word ke baad space jod dete hain, isliye dono sire kaat do:

```js
const wanted = (req.query.q ?? "").trim().toLowerCase();
```

**2. Ek kitab se poocho.** `includes` theek wahi signs dhoondhta hai jo aap dete ho. Uske liye `+`, `.` aur `(` ka koi khaas matlab nahi hai:

```js
const holds = (text) => text.toLowerCase().includes(wanted);
```

**3. Title ya author.** `||` ke saath `filter` list par ek hi baar chalta hai. Text dono taraf ho tab bhi kitab ek hi baar aati hai, aur stall ka kram bana rehta hai.

**4. Khaali case muft hai.** Har text me khaali text hota hai: `"abc".includes("")` `true` hai. Isliye `q` na ho, khaali ho ya sirf space ho, teeno me poori list milti hai, bina kisi `if` ke.

## Aam galtiyan

- **`new RegExp(q, "i")`.** Ye ek hi word me case bhula deta hai, aur tab tak chalta hai jab tak koi `C++` na likhe: wo toota pattern hai, aur buyer ko 500 milta hai. `.` aur bura hai, kyunki wo chupchaap sab kuch dhoondh laata hai. Bahar se aaya text data hai, pattern nahi.
- **Title aur author ko ek text me jodna.** Tab `notes asha` wahan bhi mil jaata hai jahan title "Notes" par khatam ho aur author Asha ho, jabki dono me se kisi me ye nahi hai.
- **Kuch na mile to 404.** Search ne apna kaam kiya, aur jawab hai "koi nahi".

Kuch hazaar kitabon ke liye aisa loop kaafi tez hai. Laakhon ke liye log database ka search index lete hain, par dono taraf ko saaf karna wahi rehta hai.

## Poora solution

[[code-tabs]]
