Ek cyber cafe mein har machine par uske IPv4 address ka sticker hai, jaise `192.168.1.20`. Kuch stickers purane hain, aur jo ladka unhe list mein type karta hai wo galtiyan karta hai. Use batao ki kaunse texts sahi address hain.

Text **sahi address** hai jab ye sab sach ho:

- Usme theek chaar parts hain, do padosi parts ke beech ek dot, aur koi aur dot nahi.
- Har part mein `0` se `9` tak ke ek ya zyada digits hain, aur kuch nahi.
- Har part 0 se 255 tak ka number hai.
- Kisi part ke aage extra `0` nahi hai. Akela `0` theek hai; `00` aur `07` nahi.

Poora text isi roop mein hona chahiye. Kahin bhi space ho to wo galat hai. Text khaali bhi ho sakta hai, aur wo sahi address nahi hai.

**`isPlainAddress(text)` likho.** Wo sahi address ke liye `true` aur baaki har text ke liye `false` return karta hai.

Function ke aas paas ka program texts padhta hai, unke aas paas ke double quotes hataata hai, aur `yes` ya `no` print karta hai. Stickers aur settings mein address isi saade roop mein likha jaata hai. Kuch programs address likhne ke doosre tareeke bhi maante hain; yahan wo galat hain.
