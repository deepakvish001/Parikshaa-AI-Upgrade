Garba night hai, aur requests music desk par cards ban kar rakhi hain. Cards bane hue hain, par abhi kuch karte nahi. **`song-card.jsx` me component `SongCard` ko chalao.** Baaki files fixed hain.

`SongCard` ko teen props milte hain: `song`, `onPlay` aur `onRemove`. Gaana bajane ke liye `onPlay(song.id)` call karo, aur card ko desk se hataane ke liye `onRemove(song.id)`. Baaki page karta hai, aur `onPlay` ki har call baje hue gaanon me 1 jodti hai.

Card ko ye karna hai:

- **Card par kahin bhi** click karo, uska gaana bajta hai: title, naam, note ya khaali jagah. **Ek click use ek hi baar bajata hai.**
- **Remove** apna card hataata hai aur use bajata **nahi**. Koi doosra gaana baj raha ho to wo bajta rehta hai. Cross `×` isi button ka hissa hai.
- Title asli button hi rehta hai, isliye us par **Enter** aur **Space** gaana ek baar bajate hain.

Texts, classes aur `aria-label` waise hi rakho. Neeche wala button gaanon ka second round laata hai, aur wo cards bhi chalne chahiye.

**Example.** `Asked by Jignesh` par click karo: desk par `Now playing: Three claps` aur `Songs played: 1` aata hai. Naye khule page par usi card ka Remove dabao: do cards bachte hain aur desk par `Nothing is playing yet` rehta hai.
