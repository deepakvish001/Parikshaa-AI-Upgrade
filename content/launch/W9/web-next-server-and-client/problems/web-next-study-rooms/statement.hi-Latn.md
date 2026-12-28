College ki library apne study rooms ek page par dikhati hai. Rooms server par padhe jaate hain, `lib/rooms.ts` ke `getRooms()` se. Phir reader browser me list chhoti karta hai.

`app/page.tsx` aur `components/room-finder.tsx` poora karo:

- Har room ek `<li>` hai, `getRooms()` ke order me, aise likha hua: `Ganga: floor 1, 4 seats, free`. Jo room khaali nahi hai uske end me `taken` aata hai.
- **Room name** label wala text field wahi rooms rakhta hai jinke naam me likhe hue letters hain. Capital aur small letters ek hi maane jaate hain, aur kinaare ke spaces nahi ginte.
- **Only free rooms** label wala checkbox taken rooms chhupa deta hai. Dono filter saath kaam karte hain.
- Kuch na bache to `No room found` dikhao, aur koi list item nahi.
- Rooms us HTML me pehle se hone chahiye jo server bhejta hai.
- `doorCode` staff ke liye hai. Wo kisi bhi roop me browser tak nahi pahunchna chahiye.
