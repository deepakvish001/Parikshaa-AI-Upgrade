Meena ki dukaan me log recharge plans ko left se right compare karte hain, isliye price ke bagal me price ho. **`style.css` me dono shelves (`.shelf`) ka layout likho.** HTML pakka hai.

| Screen ki width | Ek row me cards (`.plan`) |
|---|---|
| 600 px se kam | 1 |
| 600 px se 959 px | 2 |
| 960 px ya zyada | 4 |

Cards barabar chaude hain, beech me `24px`, side me bhi aur neeche bhi.

Card me is order me: `.name`, `.price`, `.offer`, `.perks`, `.small`, `.choose`. **Cards ki ek row me har hissa sab cards me ek hi line par shuru hota hai**, aur `.choose` buttons aur cards khatam bhi ek line par hote hain.

- Do hisson ke beech `10px` hai, us row me us hisse ke sabse lambe text se naapa hua. Cards ki har row apna naap khud leti hai; kuch chadhta nahi.
- Kuch cards me `.offer` nahi hai. Agar padosi me hai, to wo jagah khaali rehti hai aur baaki hisse apni line par rehte hain. Agar row ke kisi card me offer nahi hai, to wahan thodi extra jagah chalegi.

Card ke states:

- uska radio button checked hai: background `#fff3e8`, border ka colour `#e4572e`
- keyboard focus uske radio button par hai: poore card par outline, `3px`, solid, `#12263a`

Example: 1024 px par Student Saver me offer nahi hai, phir bhi uski list Daily Lite ki list wali line par hi shuru hoti hai.
