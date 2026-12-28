A cable car crosses a valley on three towers. The operator in the control room listens to one tower at a time and writes down each call. The form is there, but the radio is silent. **Finish the component `ControlRoom` in `control-room.tsx`.** The other files are fixed. Keep the labels, the buttons and the id `log`.

`radio.ts` gives you `connect(tower, onCall)`, which joins a channel and returns a function that hangs up, and `beep()`.

- While the shift is on, the room is only on the line of the tower chosen under **Channel**. **End the shift** hangs up. The log stays.
- Each call adds a line at the end of `#log`: tower, words, and the operator on duty at the time of the call. Older lines never change.
- `beep()` runs once for a call that comes while **Sound** is ticked.
- **A new name or a changed tick must not touch the line.** Only another tower or another shift joins again. The Radio mast counts this.

Submit does not pass with a type error.

**Example.** Tower 1 calls: `Tower 1: Fog near the top. Taken by Asha`. Change the name to `Bilal`, and Tower 1 calls again: `Tower 1: Cabin 7 is swinging. Taken by Bilal`. The mast still says `Tower 1: open, joined 1 time`.
