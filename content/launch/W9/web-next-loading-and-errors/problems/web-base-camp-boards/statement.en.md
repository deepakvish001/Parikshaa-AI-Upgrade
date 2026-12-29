**Finish the six open files in `app/camp` so that two boards, radio and weather, show on the camp pages.** The boards are parallel route slots, in `app/camp/@radio` and `app/camp/@weather`; their pages are ready, and so are `/camp` and `/camp/teams`. The layout gets each board as a prop named after its folder.

- Under the page's own text, both boards stand in an element with the class `boards`, on `/camp` and on `/camp/teams`.
- The boards do not wait for each other, and the rest of the page waits for neither. Until the radio has answered, its place says `Listening to the radio…`; for the weather, `Reading the instruments…`.
- When the instruments are frozen, their place says `The instruments do not answer`, with a button `Try again`. It asks them again without loading the page. Camp and radio stay as they are.
- `/camp/teams` shows the same boards, whether one comes by a link, types the address or reloads. The slots have no page of their own for this address.

To try it: `POST /desk` with `{"frozen": true}`. `GET /visit?path=/camp&hold=radio` shows what a visitor has (`first`) while the radio is slow; `hold=weather` does the same for the weather.
