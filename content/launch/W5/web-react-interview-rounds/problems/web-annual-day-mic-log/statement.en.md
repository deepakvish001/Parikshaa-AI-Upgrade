On annual day three singers share one mic. The helpers behind the curtain work from a log, and a helper who acts too early spoils the show. The page itself is right, but the log is not. **Repair `stage.tsx` and `singer-spot.tsx` so that the backstage log gets exactly these lines, in this order.** The other files are fixed; `say(line)` writes one line. The texts, ids and classes on the page stay.

| What happens | New lines in the log |
|---|---|
| The stage opens, also when the page opens | `Asha stands on the mark` |
| | `Curtain opens` |
| | `Asha takes the mic` |
| | `Volume 3` |
| Bikram is chosen after Asha | `Asha leaves the mark` |
| | `Bikram stands on the mark` |
| | `Asha gives the mic back` |
| | `Bikram takes the mic` |
| The volume becomes 4 | `Volume 4` |
| The stage closes while Bikram sings | `Curtain closes` |
| | `Bikram leaves the mark` |
| | `Bikram gives the mic back` |

- The names and the volume are always those of the moment. A stage that opens again starts with the singer and the volume chosen last.
- Nothing else writes a line: not a clap, not the name of the singer who is on already, not Louder at 5 or Softer at 1.
- **Clear the log** belongs to the helpers. It empties the log and does not touch the stage.

Submit does not pass with a type error.

**Example.** Open the page, press Clear the log, then Louder, then Clap. The log holds one line, `Volume 4`.
