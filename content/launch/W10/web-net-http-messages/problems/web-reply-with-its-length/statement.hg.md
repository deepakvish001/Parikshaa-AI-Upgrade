**`writeReply(method, status, reason, headers, body)` likho, jo HTTP/1.1 response ko ek text me banaye, body ki bytes wali length ke saath.** Body kisi bhi lipi me ho sakti hai: `₹40`, `தோசை`, `🍛`.

Text is kram me banta hai:

1. **status line**: `HTTP/1.1`, ek space, status number, ek space, reason;
2. diye hue headers apne kram mein, har ek: name, `:`, ek space, value;
3. ek aur header, `Content-Length`, jiski value UTF-8 mein likhi body ke **bytes** ki ginti hai;
4. ek khaali line;
5. body, bilkul jaisi hai waisi, uske baad kuch nahi.

Part 1 se 4 ki har line do characters `\r` aur `\n` par khatam hoti hai; khaali line mein bas yahi do hain.

UTF-8 mein ek character 1 se 4 bytes leta hai: code point 127 tak 1, 2047 tak 2, 65535 tak 3, usse upar 4. Yaani `A` 1 byte leta hai, `é` 2, `₹` 3 aur `🍛` 4.

Kuch replies mein body nahi jaati:

- Status `204` ya `304` ho to part 3 **aur** part 5 dono chhod do, method kuch bhi ho. (304 ke liye standard length bhejne deta hai; yahan hum kabhi nahi bhejte.)
- Warna, request ka method `HEAD` ho to sirf part 5 chhodo. Length phir bhi us body ki hai jo `GET` ko milti.

Khaali body ki length `0` hai.

`status` number hai, `headers` pairs `[name, value]` ka array, baaki strings. Poora reply ek string me return karo. Aas paas ka program tumhari string ko JSON roop me print karta hai, isliye line ka ant chaar letters `\r\n` jaisa dikhta hai.
