Nadipur Today ke desk se ek note:

> Main do phones par signed in hoon. Kal raat maine naye phone par **Sign out on all devices** dabaya. Aaj subah purane phone par desk khola. Browser ne kaha ki page bahut baar redirect karta hai. Sign-in page bhi yahi kehta hai, isliye main dobara sign in nahi kar sakti. Pichhle hafte site restart hone ke baad har phone par aisa hi tha.
>
> Aur jab main ek phone par sirf **Sign out** dabati hoon, doosre phone ka desk phir bhi kehta hai "Open on 2 devices".
>
> Lata

**Pata karo ki kya hota hai, aur use theek karo.** Tum `proxy.ts`, `app/actions.ts`, `app/desk/page.tsx` aur `app/sign-in/page.tsx` badal sakte ho. Uske baad ye rules chalte hain:

- Jo signed in nahi hai, ya jiska session khatam ho gaya hai, wo `/desk` se `/sign-in` par aata hai. Wahan form dikhta hai, aur usi phone par dobara sign in ho sakta hai.
- Jo signed in hai aur `/sign-in` kholta hai, wo `/desk` par aata hai.
- **Sign out** sirf is device ka session khatam karta hai, kisi aur ka nahi. **Sign out on all devices** is person ke saare sessions khatam karta hai, aur kisi doosre person ke nahi. Dono `/sign-in` par le jaate hain.
- Jis cookie ka session khatam ho chuka hai, uski copy kuch nahi kholti.
- Proxy session store nahi padhta. `/desk` ki ek request log me `session store: read` ek hi baar likhti hai.

Try karne ke liye `lata@nadipur.example` aur `mango-tree-bell` se sign in karo, ya `/as/lata`, `/as/meera` ya `/as/irfan` kholo.

**Example:** Lata do phones par signed in hai aur ek par **Sign out** dabati hai. Doosre phone ka desk kehta hai "Open on 1 device".
