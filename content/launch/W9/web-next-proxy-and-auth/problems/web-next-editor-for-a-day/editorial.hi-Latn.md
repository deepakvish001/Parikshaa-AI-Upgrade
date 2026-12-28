## Chhupa hua button sirf ek suvidha hai

Button na dikhane se reporter ek bekaar click se bach jaata hai. Rukta usse koi nahi. Server action bhi handler ki tarah ek address hai jo `POST` leta hai, aur jo page dopahar me khula tha uske buttons shaam ko bhi wahin hain. Isliye "kya ye person publish kar sakta hai?" wahan poocha jaata hai jahan story badalti hai, har baar.

Action aur handler ek hi kaam ke do darwaaze hain. `publishStory` khud sawaal poochta hai, isliye teesra darwaaza, jaise email ka button, pehle din se safe hoga. Dono callers sirf nateeje ka anuvaad karte hain: ek sentence me, doosra status me.

## Subah wala role

Session me ek `role` hai, aur wo sabse chhota raasta lagta hai. Lekin wo sign in ke waqt ki copy hai. Meera ke paas wo sign out tak rehti hai, aur isme hafte lag sakte hain. Kaam par ye aise dikhta hai: "humne uske rights hata diye, phir bhi wo kar paayi". Ulta bhi utna hi aam hai: "sign out karke wapas aao, tab chalega".

Session se sirf ye lo ki kaun hai. Wo person kya kar sakta hai ye badalta rehta hai, isliye use zaroorat ke waqt padho.

## Message kahan rehta hai

Mana hone ke baad page dobara draw hota hai, ab bina buttons ke. Button ke paas rakha message uske saath hi gayab ho jaata. Yahan `useActionState` list me hai, saare cards ke upar. `revalidatePath` action ke jawab ke saath naya page laata hai, aur list apni jagah par rehti hai, isliye uska state bhi rehta hai.

[[code-tabs]]

## 401, 403, 404

`401` ka matlab "main tumhe nahi jaanta", `403` ka matlab "jaanta hoon, par tum nahi kar sakte". Role story se pehle check hota hai, isliye reporter API se ye pata nahi kar sakta ki kaun si ids hain.

## Kaam par

Kuch teams ek read bachane ke liye role ko signed token me rakhti hain. Tab hataya hua role token khatam hone tak zinda rehta hai, isliye wo tokens chhote rakhti hain, aur zaroori kaamon ke liye phir bhi store padhti hain.
