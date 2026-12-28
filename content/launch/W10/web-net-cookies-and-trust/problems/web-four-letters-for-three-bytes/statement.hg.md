School ki ghanti ek chhota notice dikha sakti hai, par uska purana cable sirf 64 saade letters aur sign `=` le jaata hai. Notice mein spaces, `₹` ya Hindi letters ho sakte hain. Isliye uske bytes pehle ek doosre roop mein likhe jaate hain. Is roop ka naam **Base64** hai.

Byte 0 se 255 tak ka number hai, yaani 8 bits. Bytes ko Base64 mein aise likhte hain:

- Bytes ko 3 ke group mein lo. Unke bits saath saath rakho, har byte ka sabse bada bit pehle: 24 bits.
- 24 bits ko 6 bits ke 4 tukdon mein kaato. Har tukda 0 se 63 tak ka number hai aur ek letter banta hai:

| number | letter |
|---|---|
| 0 se 25 | `A` se `Z` |
| 26 se 51 | `a` se `z` |
| 52 se 61 | `0` se `9` |
| 62 | `+` |
| 63 | `/` |

- Aakhri group chhota ho sakta hai. **2 bytes** hon to ant mein do `0` bits jodo: 18 bits se 3 letters bante hain, phir ek `=` likho. **1 byte** ho to chaar `0` bits jodo: 12 bits se 2 letters bante hain, phir `==` likho.

Isliye code ki length hamesha 4 se divide hoti hai, aur zero bytes ka code khaali hota hai.

**Do functions likho.** `toCode(bytes)` ko 0 se 255 tak ke numbers ka array milta hai aur wo code ko string mein return karta hai. `fromCode(code)` ko ek sahi code milta hai aur wo uske bytes ka array return karta hai.

Aas paas ka program text ko UTF-8 bytes mein badalta hai aur wapas bhi, isliye tum sirf numbers ke saath kaam karte ho. Wo `Buffer`, `btoa` aur `atob` hata deta hai: code haath se banao.
