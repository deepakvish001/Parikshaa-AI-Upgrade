## Samasya

**Phate hue pieces mein aate text se answers padho, aur har ek ko us piece mein batao jahan wo khatam hota hai.**

```text
Input                                                            Output
3 5                                                              2 200 "2 chai"
GET GET POST                                                     4 200 "milk, 2"
"HTTP/1.1 200 OK\r\nContent-Length: 6\r\n\r\n2 ch"               4 201 ""
"aiHTTP/1.1 200 OK\r\nTransfer-Encoding: chu"                    answers 3
"nked\r\n\r\n4\r\nmilk\r\n3\r\n, 2\r"
"\n0\r\n\r\nHTTP/1.1 201 Created\r\ncontent-length: 0\r\n\r\n"
""
```

Pehle answer ko piece 1 ke baad do letters chahiye. Doosre ka ant pieces 3 aur 4 mein bata hua hai, aur teesre ko headers ke baad koi letter nahi chahiye.

## Samasya samjho

- Piece answers ki seema ke baare mein kuch nahi batata; TCP sirf bytes ka sahi kram pakka karta hai.
- Size line `0` abhi ant nahi hai: trailer lines aur khaali line aati hain.
- `HEAD` ka answer length bata sakta hai aur phir bhi usme body nahi hoti.

> **Note:** Terminal mein `curl -v --raw` aise page par chalao jo bhejte waqt ban raha ho: aksar chunk sizes dikhte hain. Rules RFC 9112 ke sections 6.3 aur 7.1 mein hain. Asli reader dono length headers dekh kar connection band karta hai, kyunki isse hamle hote hain.

## Hal tak pahuncho

### Example 1: phati hui size line

Pieces hain `1`, `0\r`, `\nabc`. Pehle ke baad reader khuli line `1` rakhta hai. Doosre se wo `10\r` banti hai. `\n` use band karta hai: hexadecimal `10` matlab 16 letters, aur `abc` ke baad 13 baaki hain.

**Kyun ye example?** Jo reader har piece ko akela dekhta, wo sizes 1 aur 0 padhta.

### Brute force

Piece jodo aur answer ko shuru se dobara padho. Ek letter ke 140,000 pieces aur 20,000 chunks par ye ek billion se zyada steps hain.

### Optimal

Reader hamesha chhe mein se ek state mein hota hai: status line, header, saadi body ke letters, chunk size, chunk ke baad line ka ant, trailer. Line tab tak rakhi jaati hai jab tak uska `\n` na aaye; letters sirf ginti mein ghatte hain. Har state batati hai ki agli kaunsi hai, isliye koi letter do baar nahi padha jaata.

## Code likho

Ek `ReplyReader` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L + p) hai aur extra space O(L) hai.

Aam galti: Chunked body ka ant dhoondhne ke liye `0\r\n\r\n` khojna. Chunk ke letters mein bilkul yahi ho sakta hai.

**Ye yaad rakho ki kiska wait hai, ye nahi ki kya padh chuke ho.**
