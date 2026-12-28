## Idea

`insertMany` aam taur par kram se chalta hai aur pehle mana kiye gaye document par ruk jaata hai. Uske baad ki rows try hi nahi hoti. `{ ordered: false }` ke saath database **har** document ko try karta hai, jo save ho sakte hain unhe save karta hai, aur baaki sabki report ek saath deta hai.

[[code-tabs]]

## Error ko padhna

Ek bhi document mana ho jaaye to `insertMany` error throw karta hai. Par is error ka matlab ye nahi ki kuch save nahi hua. Ye ek report hai:

- `err.insertedCount` batata hai ki kitne save hue.
- `err.writeErrors` me har mana kiye gaye document ki ek entry hai, aur uska `index` us list me jagah hai jo **aapne `insertMany` ko di**, ginti 0 se.

Ye wo list nahi hai jo clerk ne bheji thi, kyunki bina naam wali rows isme se nikal chuki hain. Isliye har sahi student ke saath uska row number rakha jaata hai, aur `good[index].row` wapas sahi row tak le jaata hai.

Agar koi sahi row bachi hi nahi, to `insertMany` ko call hi mat karo: khaali list par driver error throw karta hai.

## Do doubles me se koi bhi kyun reh sakta hai

`ordered: false` ke saath database tez chalne ke liye inserts ka kram badal sakta hai. MongoDB khud kehta hai ki is kram par bharosa mat karo. Agar pehle wale ka rehna zaroori hai, to save karne se pehle list ke andar ke doubles apne code me dhundho.

## Ek aur sahi tareeka

Rows ko ek ke baad ek save karna, har ek apne `try` ke saath, wahi jawab deta hai. Padhne me aasan hai, par tab 140 rows ka matlab hai database ke 140 chakkar.

## Aam galtiyan

- **`ordered: false` nahi likha.** Row 3 me ek liya hua number, aur rows 4 se 140 tak chupchaap kho jaati hain.
- **`row: index + 1`.** Ye tab tak sahi lagta hai jab tak liye hue number ke upar koi bina naam wali row na ho. Phir clerk galat bachche ko theek karta hai.
- **`catch` me `added: 0`.** Clerk list dobara bhejta hai, aur ab har row liya hua number hai.
- **Liye hue numbers pehle dhundh lena, bina `catch` ke.** Jo number list me do baar aata hai uska register ko pata nahi, isliye error phir bhi aata hai.
