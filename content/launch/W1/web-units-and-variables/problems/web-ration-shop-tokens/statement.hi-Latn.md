Ration ki dukaan apne token screen par dikhati hai: counter par bada, line me normal, aur jinka kaam ho gaya unka chhota. Sab wahi `.token` hain, bas bade ya chhote. **`style.css` me token ka size aise likho ki har token har size par ek hi shape me rahe.** HTML aur `page.css` pakke hain.

Letters token ke **aas-paas** ke text se naape jaate hain:

| Class | Letters |
|---|---|
| `.token` | 0.8 guna |
| `.token` ke saath `.token-small` | 0.7 guna |
| `.token` ke saath `.token-large` | 2.4 guna |

Baaki sab token ke **apne** letters se naapa jaata hai:

- Padding: upar aur neeche 0.25 guna, left aur right me 0.75 guna.
- Konon ka radius: 0.5 guna.
- Icon, `.token-icon`: 1.25 guna, chauda bhi aur ooncha bhi.
- Icon aur number ke beech ki jagah: 0.5 guna.

Zyadatar token ke aas-paas ka text `20px` hai. Ek token peeli heading me hai, jahan text `40px` hai. Wahan bhi yahi niyam chalte hain, aur phone par bhi.

Example: 20px ke text me normal token ke letters 16px, padding 4px aur 12px, kone 8px, icon 20px aur jagah 8px hai. Bade token ke letters 48px aur icon 60px hai.
