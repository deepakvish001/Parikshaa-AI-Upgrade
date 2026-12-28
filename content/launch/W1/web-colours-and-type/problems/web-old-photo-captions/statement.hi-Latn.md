Town museum apni purani photos ek wall page par dikhata hai. Har `.photo` me ek bani hui `.picture` hai aur ek `.caption` jo uske neeche wale hisse ke upar rakha hai. Aaj caption ka dark panel har photo ka ek tihai hissa chhupa deta hai. Ek photo doosre museum bhi gayi hui hai, aur ye kahin dikhta nahi. **`style.css` me dono theek karo.** HTML aur `base.css` pakke hain.

**Caption ka panel**

- Uska background colour ab bhi `#20160e` hai, par sirf 70% solid, taaki photo thodi si aar-paar dikhe.
- Uske upar ke shabd poore solid rehte hain: `.name` `#fff6e2` me aur `.year` `#f2c978` me. Kisi akshar ke aar-paar photo nahi dikhti.
- Chaaron captions me aisa hi hai.

**Jo photo bahar gayi hai**

- Class `on-loan` wala card apni jagah rehta hai, par uski `.picture`, yaani poori drawing, 0.35 ki `opacity` tak halki hai.
- Uska white card, caption panel, shabd aur laal `.stamp` halke nahi hote: visitors ko wo padhne hain.
- Baaki teen pictures poori taakat me rehti hain.

Example: "The first morning train" ke peeche panel ke aar-paar patri dikhti hai, aur shabd pehle jitne hi chamakdar hain. "The ferry to the melon fields" halki hai, par uska caption baaki captions jitna hi aasaani se padha jaata hai.
