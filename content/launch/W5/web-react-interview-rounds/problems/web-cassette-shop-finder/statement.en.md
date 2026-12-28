In this cassette shop you write a word and the store room says which songs it has. Today every letter is asked, and late answers mix up the list. **Finish `finder.tsx`.** The other files are fixed. Keep its markup, ids and classes.

**When to ask**

- Ask from 2 letters on, 400 ms after the last key. Enter asks at once. After that, neither the 400 ms nor a second Enter ask again.
- Capitals, and spaces at the ends, make no difference.
- A word that was answered shows its songs at once and is not asked again.
- Only the answer for the word in the field is shown, whichever comes last.

**What `#state` says**

- `Write a song or a film` when the field is empty, `Write 2 letters or more` for one letter. The list is empty in both.
- `Looking…` from the change until the answer. The songs of before stay, and `#songs` has `aria-busy="true"`, else `"false"`.
- `1 song found`, `3 songs found`, or `No such song`.
- `The store room did not answer`, with an empty list and the button **Try again**. It asks at once and puts the focus in the field. A failure is not remembered: the same word written later is asked again.

**Keys and the slip**

- ArrowDown goes from the field to the first song and on to the next, ArrowUp goes back, from the first song to the field. The last song is the end.
- Enter or a click on a song puts it on the slip, once only.
- Escape in the field or on a song empties the field and puts the focus there. An answer on its way then changes nothing.
- If the song with the focus leaves the list, the focus goes to the field.

For practice, tick **Stop the clock** below (`time.js`): timers then wait, and time goes on only with **200 ms later** and **1 second later**. These two leave the focus where it is.

Submit does not pass with a type error.

**Example.** Write `ra` and press Enter, then add `gini` and press Enter. The songs for `ragini` come first and stay: `3 songs found`. The store room was asked 2 times.
