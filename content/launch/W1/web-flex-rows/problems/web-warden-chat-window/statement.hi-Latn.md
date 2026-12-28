Ritika aur warden ki chat ek lamba page hai, aur likhne wala box bahut neeche hai. Ise asli chat window banao. **`style.css` me layout likho.** HTML aur `chat.js` pakke hain.

**Window**

- `.chat` bilkul screen jitni oonchi hai: `.chat-head` sabse upar, `.composer` sabse neeche, aur beech ki saari jagah me `.talk`.
- `.talk` me `.pinned` hamesha dikhta hai aur sirf `.messages` scroll hota hai. Page khud kabhi scroll nahi karta.
- Jo messages dikh rahe hain unka `.day` label `.messages` ke upar rehta hai, uske kinare se `8px` par.

**Messages**

- `.msg` apne words jitna chauda hai, zyada se zyada `.messages` ki padding ke andar ki jagah ka `80%`. Wo left par hai, aur `.msg.mine` right par.
- Lamba link bhi apne message ke andar hi tootta hai. `320px` aur usse badi screen par kuch bhi sideways scroll nahi karta.

**Composer**

- `.attach`, `.field` aur `.send` ek row me hain, beech me `8px`. Buttons `44px` chaude rehte hain aur baaki jagah `.field` leta hai.
- Type karne par `chat.js` field ko lamba karta hai, 4 lines tak. Teenon ke neeche wale kinare ek line me rehte hain, aur jagah messages dete hain.

Jaise: `1024px` x `768px` par window `768px` oonchi hai, aur aakhri message, `Noted!`, composer ke upar hai. Keyboard se Monday wale link par jao: sirf messages khisakte hain, aur `Monday, 3 August` upar rehta hai.
