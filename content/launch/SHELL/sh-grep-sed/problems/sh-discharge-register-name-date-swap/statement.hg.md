Hospital har discharge hue patient ki ek line rakhta hai. Purana system surname pehle aur din pehle likhta tha, naye system ko ulta chahiye.

Line **register shape** ki tab hai jab wo `Surname, Firstname | DD-MM-YYYY |` se **shuru** ho. Dono naam sirf letters hain, comma ke baad aur har `|` ke dono taraf ek space hai, aur `DD`, `MM`, `YYYY` mein theek 2, 2 aur 4 digits hain. Doosre `|` ke baad kuch bhi ho sakta hai.

**Function `rewrite_register` likho.** Wo register ko standard input se padhta hai aur har line usi order mein print karta hai. Register shape wali line `Firstname Surname | YYYY-MM-DD |` se shuru hoti hai, aur baaki hissa bilkul waisa hi rehta hai, chahe usmein commas ya aur dates hon. Har doosri line bina badlav ke print hoti hai.
