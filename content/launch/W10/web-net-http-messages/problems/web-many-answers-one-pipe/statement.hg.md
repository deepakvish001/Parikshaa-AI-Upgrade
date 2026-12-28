Chai ki dukaan par kitchen apne jawab ek hi pipe se bhejta hai, ek ke peeche ek, bina ruke. Kaagaz tukdon mein nikalta hai, kahin se bhi phata hua. Counter wale ladke ko pata hona chahiye ki har jawab kahan khatam hota hai.

Jo browser ek connection par kai requests bhejta hai uska kaam bhi yahi hai. Answers requests ke kram mein aate hain, par text **pieces** mein aata hai jo kahin bhi kate hote hain: word ke andar, `\r` aur `\n` ke beech, ek piece mein kai answers, ya khaali. Saara text ASCII hai, isliye ek letter ek byte hai. Neeche batayi har line `\r\n` par khatam hoti hai.

Ek answer mein status line `HTTP/1.1 200 OK` hoti hai (status pehle space ke baad ka number hai), phir header lines `Name: value`, phir ek **khaali line**, phir shayad body. Header ke naam, aur value `chunked`, capital ya small letters mein aa sakte hain. In rules mein se jo pehla baithta hai wo batata hai ki answer kahan khatam hota hai:

1. Status `100` se `199`, `204` ya `304` ho, ya request ka method `HEAD` tha: **body nahi** hai, headers kuch bhi kahein. Answer khaali line par khatam hota hai.
2. Header `Transfer-Encoding: chunked` ho: body **chunks** mein aati hai. Chunk matlab ek line jisme uska size hexadecimal number mein hai (`1f` ya `1F` 31 hai, aage zeros ho sakte hain), phir theek utne letters, phir `\r\n`. Size line mein number ke baad `;` aur kuch text ho sakta hai; use chhod do. Size `0` wale chunk mein na letters hote hain na apna `\r\n`: uski size line ke baad zero ya zyada trailer lines aati hain, jinhe chhodna hai, aur ek khaali line. Wahin answer khatam. Body saare chunks jod kar banti hai.
3. Header `Content-Length: n` ho: body agle `n` letters hain, `n` `0` bhi ho sakta hai.

Yahan har answer par teen mein se ek rule baithta hai. Body mein kuch bhi ho sakta hai, `\r\n` ya answer jaisa dikhne wala text bhi.

`100` se `199` status wala answer sirf beech ki khabar hai: wo **koi request** use nahi karta, aur usi request ka asli answer abhi aana hai.

**Class `ReplyReader` likho.** `new ReplyReader(methods)` ko requests ke methods kram mein milte hain. `feed(text)` agla piece leta hai aur un answers ka array return karta hai jo **isi piece mein khatam** hote hain, kram mein, har ek `{ status, body }`, yaani number aur string; `100` se `199` wale bhi khaali body ke saath return hote hain. Aakhri answer adhoora reh sakta hai.
