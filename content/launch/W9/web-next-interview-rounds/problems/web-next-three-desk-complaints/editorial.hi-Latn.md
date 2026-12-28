## File kholne se pehle

Strong candidate pehle har complaint ko khud hota hua dekhta hai. Isme das minute lagte hain aur tees bachte hain. Saath me bolo ki har report se kya baahar ho gaya.

- Farida ka notice ek page par hai, doosre par nahi. To save hua, aur store sahi hai. Front page purana hai, aur har computer par purana hai: uski copy server par rakhi hai.
- Sanjay ka pehla visit chup tha, baad ka har visit nahi. Ward chunne ke baad kuch alag hai, aur sirf uske browser me.
- Lata numbers deti hai: 150 ms ke chaar jawab 600 ms bante hain, agar ek ke baad ek pooche jaayein.

Phir sirf usi raaste ka code padho, ek cheez theek karo, aur dobara try karo.

## Notice jo pahunchta nahi

Build `/` ko ek baar draw karta hai, kyunki usme kuch bhi visitor par depend nahi karta. Next.js wo page tab tak rakhta hai jab tak koi na bataye ki wo purana ho gaya. Dono actions ne ye sirf `/desk` ke liye bataya. `revalidatePath("/")` front page ko bhi mark karta hai, aur agla visit use naya draw karta hai.

Front page par `force-dynamic` lagane se bhi Farida khush ho jaayegi. Par tab din ke 40,000 visits store padhenge, us page ke liye jo kuch hi baar badalta hai. Aur har fault ka bhai bhi dhoondho: notice hataane me bhi yahi kami thi, bas kisi ne abhi complaint nahi ki thi.

## Page jo jhilmilata hai

React chahta hai ki browser me uski pehli drawing server ke HTML jaisi ho. Server `localStorage` nahi dekh sakta, isliye usne `All wards` draw kiya. Browser ne turant `Ghat` padha aur kuch aur draw kiya. Tab React HTML ko phenk kar phir se shuru karta hai: wahi jhilmilahat hai aur wahi laal error (hydration mismatch).

To pehli drawing me wahi hona chahiye jo server ko pata tha, aur yaad rakha hua ward uske theek baad aaye. `useSyncExternalStore` me iski jagah hai: uska teesra argument server aur pehli drawing ki value hai. Ek effect jo pehli drawing ke baad state set kare, wo bhi chalta hai. Browser taiyaar hone tak kuch na dikhane se bhi error jaata hai, par notices HTML se nikal jaate hain.

## Page jo line me intezaar karta hai

Har `await` function ko rok deta hai, isliye agla sawaal jawab aane ke baad hi poocha jaata hai. Chaaron ko ek doosre se kuch nahi chahiye: `Promise.all` unhe saath me poochta hai. Ward board me yahi intezaar zyada chhupa hua hai. Uska page paani ke time ka await karta hai, aur uske baad hi wo do components draw hote hain jo baaki poochte hain.

[[code-tabs]]

## End me kya bolna hai

Har ek ki kahani batao: maine kya dekha, galti kahan thi, hum ise pehle kaise dekh sakte the. Jo test save karke front page kholta hai, wo pehli galti pakadta hai. Asli browsers ki error reports doosri. Server ki requests ka trace, bars me bana hua, teesri ko seedhi ki tarah dikhata hai. Time aur ho to: ek hi jagah jo jaanti ho ki notices kin pages par hain, ya data ke liye ek tag (`updateTag`), taaki naya page chhoote nahi. Slow boxes `Suspense` ke saath baad me aa sakte hain.
