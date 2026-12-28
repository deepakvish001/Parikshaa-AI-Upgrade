It is garba night, and the requests lie on the music desk as cards. The cards are drawn, but they do nothing yet. **Make the component `SongCard` in `song-card.jsx` work.** The other files are fixed.

`SongCard` gets three props: `song`, `onPlay` and `onRemove`. Call `onPlay(song.id)` to play the song and `onRemove(song.id)` to take the card off the desk. The page does the rest, and each call of `onPlay` adds 1 to the songs played.

What a card must do:

- A click **anywhere on the card** plays its song: on the title, the name, the note or the empty space. **One click plays it once.**
- **Remove** takes its card away and does **not** play it. If another song is playing, it plays on. The cross `×` is a part of this button.
- The title stays a real button, so **Enter** and **Space** on it play the song once.

Keep the texts, the classes and the `aria-label` as they are. The button below brings a second round of songs, and those cards must work too.

**Example.** Click on `Asked by Jignesh`: the desk says `Now playing: Three claps` and `Songs played: 1`. On a fresh page, click Remove on that card: two cards are left and the desk says `Nothing is playing yet`.
