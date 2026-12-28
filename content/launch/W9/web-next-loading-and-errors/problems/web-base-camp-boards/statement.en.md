At base camp hang two boards: the radio and the weather. On the site they are parts of their own, in `app/camp/@radio` and `app/camp/@weather`. Their pages are ready, and so are `/camp` and `/camp/teams`. Nobody shows the boards yet.

**Finish the six files that are open** in `app/camp`. The layout gets each board as a prop with the name of its folder.

- Under the page's own text, both boards stand in an element with the class `boards`. That holds for `/camp` and for `/camp/teams`.
- The boards do not wait for each other, and the rest of the page waits for neither. Until the radio has answered, its place says `Listening to the radio…`; for the weather it is `Reading the instruments…`.
- When the instruments are frozen, their place says `The instruments do not answer`, with a button `Try again`. It asks them again without loading the page. Camp and radio stay as they are.
- `/camp/teams` shows the same boards, whether one comes by a link, types the address, or loads the page again. The slots have no page of their own for this address.

To try it: `POST /desk` with `{"frozen": true}`. `GET /visit?path=/camp&hold=radio` shows what a visitor has (`first`) while the radio is slow, and `hold=weather` does so for the weather.
