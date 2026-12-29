**`style.css` me page ko asli chat window banao.** HTML aur `chat.js` pakke hain.

**Window**

- `.chat` bilkul screen jitni oonchi: `.chat-head` upar, `.composer` neeche, beech ki saari jagah me `.talk`.
- `.talk` me `.pinned` hamesha dikhe aur sirf `.messages` scroll ho. Page kabhi scroll na kare.
- Dikh rahe messages ka `.day` label `.messages` ke upar rahe, kinare se `8px`.

**Messages**

- `.msg` shabdon jitna chauda, zyada se zyada `.messages` ki padding ke andar ki jagah ka `80%`. Left me, aur `.msg.mine` right me.
- Lamba link bhi message ke andar toote. `320px` se upar sideways scroll nahi.

**Composer**

- `.attach`, `.field`, `.send` ek row me, `8px` door. Buttons `44px` chaude; baaki `.field` ka.
- Type karne par `chat.js` field ko 4 lines tak lamba karta hai. Teeno ke neeche wale kinare ek line me, aur jagah messages dete hain.

Jaise: `1024px` x `768px` par window `768px` oonchi, aakhri message `Noted!` composer ke upar. Keyboard se Monday wale link par jao: sirf messages khiskein, aur `Monday, 3 August` upar.
