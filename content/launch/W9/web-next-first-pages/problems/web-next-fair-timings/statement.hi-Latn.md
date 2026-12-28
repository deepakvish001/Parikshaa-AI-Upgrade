Nagpur Handloom Fair ki ek chhoti site hai, Next.js me bani hui. Uska home page taiyaar hai. Ab log do baatein poochte hain: fair kab khula hai, aur silk hall me kya hai?

Next.js me **folder se address banta hai**. `app` ke andar ka folder address ka ek hissa hai, aur usme `page.tsx` naam ki file wo page hai jo logon ko wahan dikhta hai. `app/timings/page.tsx` wo page hai jo `/timings` par khulta hai. File apna component `export default` se deti hai.

**1. `app/timings/page.tsx` poora karo.** Main heading `Timings` rehne do. Sentence ki jagah ek list dikhao jisme ye teen `<li>` hon:

- `Friday: 11 am to 8 pm`
- `Saturday: 10 am to 9 pm`
- `Sunday: 10 am to 6 pm`

**2. `/halls/silk` par ek naya page banao.** Uski abhi koi file nahi hai, isliye sahi jagah par file banao. Usme ye ho:

- main heading `Silk hall`
- ek paragraph: `Banarasi, Kanchipuram and Chanderi sarees at 14 stalls.`

Upar ke menu me dono pages ke link pehle se hain. Akela `/halls` koi page nahi hai: wo "not found" hi rehna chahiye.

**Example.** Jo `/halls/silk` type karta hai use menu, heading `Silk hall` aur uske neeche paragraph dikhta hai.

`app/globals.css` me `list` naam ki class hai jo list ko sundar banati hai. Chaho to use karo.
