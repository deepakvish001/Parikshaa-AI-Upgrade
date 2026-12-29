## Chuppi ka matlab na nahi

App ko jawab na mile to wo jaan nahi sakti ki kya hua. Ho sakta hai order pahuncha hi na ho. Ho sakta hai khaana ban gaya ho, aur sirf jawab kho gaya ho. Isliye use phir poochhna padta hai, aur server ko "phir se" aur "naya" me farak karna aana chahiye. Key bas itna hi karti hai, par tabhi jab server har kadam par use sambhal kar rakhe.

## Kaam se pehle key likho

Purana code key tab yaad rakhta tha jab order ban jaata tha. Kitchen thoda samay leti hai, aur usi beech doosri request ko kuch nahi milta aur wo doosra dabba shuru kar deti hai. Isliye key pehle database me jaati hai, aur uske baad hi kitchen ko pata chalta hai.

Pehle dekhkar baad me mat likho: do ek saath dekh sakte hain. Table ko unique niyam se doosri row mana karne do, aur dekho ki aapki li gayi ya nahi. **Likhna hi dekhna hai.** Ye das server ke saath bhi chalta hai, jahan ek process ka lock nahi chalta.

## Key kiske liye hai

Har app apni key apne tareeke se ginti hai, isliye do shopper ki key ek ho sakti hai. Akeli key se dhoondhoge to ek ka order doosre ko mil jaata hai. Key shopper ki hai, aur unique niyam dono se milkar banta hai.

Wo ek hi order ki bhi hai. Wahi key doosre count ke saath aaye to kisi se galti hui hai, aur pyaara sa haan use chhupa deta hai: shopper 4 ka intezaar karta hai aur 2 milte hain. Milao, aur saaf bata do.

## Chal raha, ho gaya, ya gaya

Ek koshish ke baare me teen baatein jaanni hain. Chal rahi hai: bata do, aur app phir poochhe. Ho gayi: pehla jawab do. Fail hui: tab kuch hua hi nahi, aur key free honi chahiye. Fail ko jawab ki tarah rakhoge to ek minute band rahi kitchen is shopper ke liye hamesha band hai.

## Ek row, ek sach

Order file me aur key memory me, dono ki zindagi alag hai, aur restart ye dikha deta hai. Yahan key order ki row me hi hai, isliye dono me se koi akela nahi hota.

Ek chhed bachta hai. Kitchen pakaa rahi ho aur server band ho jaaye, to row hamesha "chal raha" kehti hai. Tab kisi ko kitchen se poochhna hoga ki usne kya kiya. Koi table ye khud nahi jaan sakti.
