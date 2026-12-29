## Token chaabi hai, tasveer nahi

Screen ne login form phir se dikha diya, to isse koi log out nahi hua. Token ab bhi browser ki memory me, copy kiye address me, ya chor ki jeb me ho sakta hai. Session tabhi khatam hai jab server uske token ko mana kare. Isliye har shikayat ke liye sawaal ek hi hai: ye token wapas aaye to dhoondhne par kya milta hai?

## Do list jinhe ek jaisa rehna hai

Purana code har session do jagah rakhta tha: token se ek table me, aur har member ki apni list me. **Log out** list saaf karta tha, dhoondhna table se hota tha. Jab bhi ek baat do jagah likhi ho, koi na koi raasta sirf ek ko badlega. Ek hi table rakho, aur member ki list tab usi se nikaalo jab koi poochhe. Har member ke do-chaar device hain, isliye iska kharch kuch nahi, aur bug ke rehne ki jagah hi nahi bachti.

**Log out everywhere** me ek aur jaal tha. Wo list par chalta tha aur usi list se cheezein nikaalta tha. Pehli gayi to doosri uski jagah aa jaati hai, aur chaal us par se nikal jaati hai. Ek device ho to sab theek chalta hai, isliye kisi ne dekha nahi. Pehle jama karo ki kya jaana hai, phir hatao.

## Ek session, do ghadi

"Aakhri baar kab dikha" member ke naam likha tha, isliye phone desk ko zinda rakhta tha. Wo session ka hona chahiye. Par itna kaafi nahi: jo page khud refresh hota hai wo kabhi chup nahi hota. Isliye ek doosri seema hai, login se gini hui, jise koi request aage nahi badha sakti. Naya samay likhne se **pehle** dono dekho. Warna har baar dekhna hi mare hue session ko zinda kar deta hai.

## Naya password matlab: sab bahar

Log password tab badalte hain jab dar ho ki koi aur andar hai. Purane session chalte rahein to badalna kal ke login se bachata hai, aaj ke mehmaan se nahi. Baaki sab khatam karo, aur jisne badla use rakho, kyunki usne abhi-abhi dikhaya hai ki use purana password pata hai.

## Jawab jo zyada bol deta hai

"Aisa email nahi hai" achha lagta hai, aur isse koi anjaan aadmi email ki poori list aazma kar jaan leta hai ki kaun member hai. Dono galti ka ek hi jawab ye band karta hai. Doosra darwaza log bhool jaate hain: bhoole hue password ka page. Wo sabko ek hi baat kehta hai, farak sirf mail me hai. Jawab me laga samay bhi bol sakta hai, isliye yahan password ki jaanch us email par bhi utni hi der kaam karti hai jo kisi ka nahi.
