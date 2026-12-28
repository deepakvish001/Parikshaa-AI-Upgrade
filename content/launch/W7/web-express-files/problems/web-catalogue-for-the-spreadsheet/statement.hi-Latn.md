Book market apni poori catalogue CSV file me deta hai. Pehla version ek comma par hi ladkhada jaata hai, aur ek bhi kitaab bhejne se pehle saari padh leta hai. **`spreadsheet.js` naye sire se likho:** uska default export `GET /catalogue.csv` ka jawab deta hai.

Baaki sab diya hua aur read-only hai. `catalogue.js` ka `readBooks()` kitaabein ek-ek karke deta hai (`for await`), aur kabhi bhi toot sakta hai.

**File**, `text/csv` ke roop me:

- Pehle line `id,title,author,price,note`, phir har kitaab ki ek line, usi order me jisme wo aati hain. **Har** line `\r\n` par khatam hoti hai, aakhri bhi. Kitaabein na hon to sirf pehli line.
- Jis cell me comma, `"` ya line break (`\r` ya `\n`) ho, wo double quotes me aata hai, aur uske andar ka har `"` do baar likha jaata hai. Kisi aur cell ko quotes nahi milte.
- `null` ya gayab value khaali cell hai. `0` to `0` hi hai.

Jaise `books.json` ki kitaab 2 ban jaati hai

```text
2,"Physics, part 1","D. ""Dev"" Rao",85,
```

**Jab padhna toot jaaye**

| Kab toota | Caller ko kya mila |
|---|---|
| pehli kitaab se pehle | `500` aur `{"error": "The catalogue cannot be read"}`, JSON me |
| uske baad | kata hua connection: jawab kabhi aise khatam na ho jaise poora ho |

Dono ke baad server chalta rehta hai. `GET /try` dikhata hai ki aapke route ke caller ne kya dekha; katne par `whole` `false` hota hai.

**Dheeme callers.** Catalogue memory se bhi lambi ho sakti hai. Jab caller lena band kar de, to kitaabein padhna bhi rok do, jab tak wo phir se na le. `GET /slow` aisa hi caller hai: lambi catalogue ke liye `allTaken` `false` hona chahiye.

Server `process.env.PORT` par sunta hai. Aap `express` aur jo Node me pehle se hai, wo import kar sakte ho.
