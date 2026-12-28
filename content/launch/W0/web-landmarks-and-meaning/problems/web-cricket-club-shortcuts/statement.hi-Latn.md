Rohan Kaveri Cricket Club ke liye khelta hai aur mouse nahi chala sakta. Is page par wo gyarah baar Tab dabata hai, do menu paar karta hai, tab pehli team sheet tak pahunchta hai. Uski dost Zoya yahi page sunti hai: uske screen reader ko do menu milte hain aur dono me fark nahi pata chalta. **`index.html` badlo** taaki dono jaldi pahunchein.

1. **Menu paar karo.** Page par pehla Tab ek naye link par pahunchta hai, `Skip to fixtures`. Use `class="skip"` do: styles aise link ko nazar se bahar rakhte hain aur focus aane par dikhate hain. Us par Enter user ko `<main>` par le jaata hai: **agla** Tab "Team sheet, 3 January" par pahunchta hai.
2. **Do naam.** Screen reader ke liye upar wale menu ka naam `Main menu` hai, aur paanch teams wale menu ka naam `Teams`. "navigation" shabd reader khud jodta hai, isliye use naam me mat likho.
3. **Main kahan hoon?** Ye page "Fixtures" hai. Main menu ke isi link par screen reader "current page" kehta hai, aur kisi doosre link par nahi. Styles tab us link ko halka background dete hain; iske liye class nahi chahiye.

Baaki saare texts aur links waise hi rehte hain.

**Example.** Rohan page kholta hai aur dabata hai Tab, Enter, Tab. Focus "Team sheet, 3 January" par hai: teen keys, 12 nahi.
