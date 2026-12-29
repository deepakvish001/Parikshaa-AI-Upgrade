**`index.html` badlo** taaki keyboard aur screen reader wale jaldi content tak pahunchen. Abhi pehli team sheet se pehle gyarah baar Tab dabana padta hai, aur dono menu ek jaise sunai dete hain.

1. **Menu paar karo.** Page par pehla Tab ek naye link `Skip to fixtures` par jaata hai. Use `class="skip"` do: styles aise link ko chhupate hain aur focus par dikhate hain. Us par Enter `<main>` par le jaata hai: **agla** Tab "Team sheet, 3 January" par pahunchta hai.
2. **Do naam.** Screen reader ke liye upar wale menu ka naam `Main menu` hai, aur paanch teams wale ka `Teams`. "navigation" reader khud jodta hai, use naam me mat likho.
3. **Current page.** Ye page "Fixtures" hai. Main menu ke isi link par screen reader "current page" kahe, kisi aur par nahi. Styles us link ko halka background dete hain; class nahi chahiye.

Baaki texts aur links waise hi rehte hain.

**Example.** Page kholo aur Tab, Enter, Tab dabao. Focus "Team sheet, 3 January" par hai: teen keys, 12 nahi.
