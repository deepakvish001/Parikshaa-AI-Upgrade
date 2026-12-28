## Idea

`execFile` end ka intezaar karta hai aur saara output ek saath deta hai, 1 MB tak; usse upar wo program ko maar deta hai. `spawn` output ko **stream** ki tarah deta hai, jab program kaam kar raha hota hai. Isliye har line se bas utna rakho jitna chahiye, phir box kitna bhi bada ho. Bas ye jaanna bachta hai ki output kab poora hua, aur program kaise khatam hua.

## Ek-ek kadam

**1. Start karo.** `stdio` batata hai ki uske standard input, output aur error ka kya ho:

```js
{ stdio: ["ignore", "pipe", "inherit"] }
```

Wo kuch nahi padhta, uska output hamare paas aata hai, aur uske errors wahan jaate hain jahan hamare. Jo errors aap stream ki tarah lete ho aur kabhi nahi padhte wo kho jaate hain, aur bahut saare hon to doosra program ruk kar aapka intezaar karta hai.

**2. Lines, tukde nahi.** Tukda line ya letter ke beech me khatam ho sakta hai. `node:readline` ka `createInterface` aadhe hisse ko tab tak rakhta hai jab tak doosra aadha na aaye, aur aakhri line bhi deta hai, line end ho ya na ho.

**3. End.** `"exit"` kehta hai ki program gaya. Uska output abhi raaste me ho sakta hai, ya koi helper likh raha ho sakta hai jise usne start kiya. `"close"` tab aata hai jab output bhi band ho, isliye usi ka intezaar karo:

```js
const closed = once(copier, "close");
```

Ise padhne se **pehle** maango. Event ek hi baar aata hai, aur der se aane wale ke liye koi use dohrata nahi.

**4. Code ya signal.** `"close"` do values deta hai, aur unme se ek `null` hoti hai. Maare jaane par code `null` hota hai, aur `process.exitCode = null` ka matlab 0 hai. Isliye `code ?? 1`.

## Aam galtiyan

- **`text += piece`** har tukde ko akele text banata hai. Kata hua letter � ban jaata hai, aur report me ek nayi aawaaz aa jaati hai.
- **`piece.toString().split("\n")`** har tukde ke dono siron par aadhi lines deta hai.
- **Failure ke liye sirf `if (code !== 0)`.** Maare jaane par wo "ended with null" print karta hai.

Terminal me `echo $?` SIGKILL se maare gaye program ke liye 137 dikhata hai: 128 aur signal ka number, 9.

## Poora solution

[[code-tabs]]
