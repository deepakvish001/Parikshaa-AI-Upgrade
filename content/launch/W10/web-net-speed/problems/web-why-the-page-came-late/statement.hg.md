Board results ki shaam ek page dheere khulta hai. Page kai files se bana hai: page khud, styles, scripts, pictures. Browser ko kuch files ka pata tabhi chalta hai jab doosri aa chuki hon, aur wo ek host ko ek saath thodi hi requests bhejta hai. Tumhara program nikaalta hai ki har file kab aati hai.

**`loadPage(setup, files)` likho.** `files` `{ host, ms, priority, needs }` ka array hai; file 1 `files[0]` hai. `needs` mein un files ke numbers hain jo khatam honi chahiye, tabhi browser ko ye file **milti** hai (uska pata chalta hai); wo iske apne number se chhote hain. Bina needs wali file time 0 par mil jaati hai.

File apne host ke ek **connection** par aati hai. Ek connection ek baar mein ek hi file laata hai. File khatam hone par wo **idle** hai, khula rehta hai aur phir use ho sakta hai. Ek host ke liye zyada se zyada **6** connections khule hote hain, HTTP/1.1 mein browsers ki aam aadat; doosre hosts isme nahi gine jaate.

Time milliseconds mein chalta hai. Har time par ye karo, isi order mein:

1. Jo files abhi khatam hoti hain, sab khatam hoti hain, aur unke connections idle ho jaate hain.
2. Jin files ke saare needs ab khatam ho chuke hain, wo sab mil jaati hain. Wo apne host par wait karti hain.
3. Har host par, jab tak koi file wait kar rahi hai aur koi connection idle hai ya 6 se kam khule hain: wait karti files mein se **sabse chhote priority number** wali lo, barabar ho to sabse chhota file number. Wo abhi start hoti hai.
   - Koi connection idle hai to use lo: file `ms` baad khatam hoti hai.
   - Warna naya kholo: file `setup + ms` baad khatam hoti hai.

Start ho chuki file na rukti hai, na doosre connection par jaati hai. Asli browsers ke rules aur baareek hain; ye hamare hain.

`{ spans, opened }` return karo: `spans[i]` file `i + 1` ka `[start, end]` hai, aur `opened` hai ki kul kitne connections khole gaye.
