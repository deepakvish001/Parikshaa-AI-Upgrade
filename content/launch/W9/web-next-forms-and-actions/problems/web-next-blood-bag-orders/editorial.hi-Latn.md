## Kaun jaanta hai ki form chal raha hai

Form ka action React chalata hai, isliye wo kab shuru hua aur kab khatam (nayi list page par aa jaane ke saath), ye React jaanta hai. `useFormStatus` yahi baat aage batata hai. Hamari apni koi state nahi hai jise set karna ho, isliye use wapas lena bhoolne ka sawaal hi nahi. Click par set hone wale `useState` ki yahi kamzori hai: click tab bhi aata hai jab browser khaali field par form ko rok deta hai, aur phir kuch kabhi khatam nahi hota.

## Ye upar dekhta hai, neeche nahi

Hook us form ki baat karta hai jo use call karne wale component ke **bahar** hai. `OrderForm` form banata hai, uske andar nahi hai, isliye wahan `pending` hamesha `false` hota hai, bina kisi error ke. Apne alag component `Send` me button form ke andar hai. Ab ye site ke har form me kaam aa sakta hai.

## Dono me se kaunsa

Button form bhejta hai to uska `name` aur `value` fields ke saath jaate hain. `data` wahi `FormData` hai, ya kuch na chal raha ho to `null`. Ek comparison se dabaya hua button doosre se alag ho jaata hai.

[[code-tabs]]

## Do orders rokne ke liye itna kaafi hai?

Disabled button jaldbaaz ungli ko rokta hai. Wo us phone ko nahi rokta jo kamzor network par wahi request phir bhejta hai, na do khule tabs ko. Jahan doosre order me paisa lagta hai, wahan server ko pata hona chahiye ki ye order wo dekh chuka hai. Is chapter ka aakhri problem yahi karta hai.
