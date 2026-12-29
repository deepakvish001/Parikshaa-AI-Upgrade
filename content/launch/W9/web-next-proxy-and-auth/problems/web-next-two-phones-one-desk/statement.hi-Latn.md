**Pata karo ki Lata ki report me kya hota hai, aur theek karo.**

> Main do phones par signed in hoon. Kal raat maine naye phone par **Sign out on all devices** dabaya. Aaj subah purane phone par desk khola. Browser ne kaha ki page bahut baar redirect karta hai. Sign-in page bhi yahi kehta hai, isliye dobara sign in nahi kar sakti. Pichhle hafte site restart ke baad har phone par aisa hi tha.
>
> Aur jab main ek phone par sirf **Sign out** dabati hoon, doosre phone ka desk phir bhi "Open on 2 devices" kehta hai.

Tum `proxy.ts`, `app/actions.ts`, `app/desk/page.tsx` aur `app/sign-in/page.tsx` badal sakte ho. Uske baad ye rules chalte hain:

- Jo signed in nahi, ya jiska session khatam hai, wo `/desk` se `/sign-in` par aata hai aur usi phone par dobara sign in kar sakta hai.
- Signed-in person `/sign-in` khole to `/desk` par aata hai.
- **Sign out** sirf is device ka session khatam karta hai. **Sign out on all devices** is person ke saare sessions khatam karta hai, kisi aur ke nahi. Dono `/sign-in` par le jaate hain.
- Khatam session wali cookie ki copy kuch nahi kholti.
- Proxy session store nahi padhta. `/desk` ki ek request log me `session store: read` ek hi baar likhti hai.

Try karne ke liye `lata@nadipur.example` aur `mango-tree-bell` se sign in karo, ya `/as/lata` kholo.

**Example:** Lata do phones par signed in hai aur ek par **Sign out** dabati hai. Doosre phone ka desk "Open on 1 device" kehta hai.
