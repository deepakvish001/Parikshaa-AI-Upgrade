## Idea

File ko le jaana copy karna nahi hai. Slip ka text disk par kahin pada hai, aur folder sirf uska naam rakhta hai. `rename` naam aur folder badalta hai; text ko chhuta bhi nahi. Isliye badi file me bhi wo jaldi hota hai, aur aisa koi pal nahi aata jab do slips hon.

## Ek-ek kadam

**1. Naam padho.** `readdir` `2026-11-03-a12.txt` deta hai, us tak ka raasta nahi. `join` se aage folder phir jodo, warna Node current folder me dhoondhta hai. Naam kis order me aayenge, iska Node koi vaada nahi karta; yahan uski zaroorat bhi nahi.

**2. Poore naam se tay karo.** Pattern slip ko month aur baaki hisse me kaatta hai, aur doosre sab kaagazon ke liye `null` deta hai:

```js
const slip = /^(\d{4}-\d{2})-(\d{2}-.+\.txt)$/;
```

**3. Folder banao, phir le jao.** `rename` folder nahi banata. `recursive` ke saath `mkdir` ek hi call me `kept` aur month dono bana deta hai.

**4. Har kadam ka wait karo.** Tumhara promise poora hote hi `drawer.js` drawer me dekhta hai.

## Pehle dekho, ya seedha karo?

`recursive` ke bina, folder pehle se ho to `mkdir` `EEXIST` throw karta hai. Tum har call se pehle `existsSync` se poochh sakte ho. `recursive` ke saath poochhna hi nahi padta: uska matlab hai "dekh lo ki ye folder ho", aur ye har shaam sach hai. `rm` ke paas bhi aisa shabd hai, `{ force: true }`: file pehle hi ja chuki ho to error nahi.

## Aam galtiyan

- **Month ka folder ek hi baar ke liye banana.** Pehli shaam sab chalta hai. Phir November ki ek late slip aati hai, aur program us folder par ruk jaata hai jo pehle se hai.
- **Async function ke saath `forEach`.** `forEach` kisi ka wait nahi karta, isliye `putAway` khatam ho jaata hai aur har slip abhi drawer me hi padi hai.
- **Text naye sire se likhna aur purani file bhool jaana.** Agli shaam wahi slips phir gini jaati hain.
- **`includes("tmp")`.** Ye `tmp-beds.txt` ko phenk deta hai. `rm` jo hatata hai wo kisi bin me nahi jaata.

Aur ek galti jo kisi ko dikhti nahi: `rename` usi naam ki file ko bina kuch kahe badal deta hai. Isiliye din naam me rehta hai; sirf `a12.txt` hota to room ki doosri slip pehli ko mita deti.

## Kaam par

Uploads, logs aur reports bilkul aise hi date ke folders me rakhe jaate hain, ek chhote program se jo har raat chalta hai aur do baar chal jaaye to bhi kuch nahi bigadta.

## Poora solution

[[code-tabs]]
