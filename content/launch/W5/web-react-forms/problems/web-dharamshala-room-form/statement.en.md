Pilgrims ask for a room at a dharamshala with this form, and the office reads only the slip at the bottom. The form is drawn, but the slip never changes. **Make the component `RoomForm` work in `room-form.jsx`.** The other files are fixed. Keep the labels and the id `slip`.

**First values:** Name empty, Pilgrims `2`, Room `Fan room`, Arrival `Morning`, both boxes not ticked.

**The slip** `#slip` always follows the form, whatever is changed first. Its parts are joined with a comma and a space, in this order:

1. the name
2. the pilgrims: `4 pilgrims`, but `1 pilgrim`
3. the room, then the arrival, as they are called in the form
4. `ground floor`, only if that box is ticked
5. `extra blankets`, only if that box is ticked

When Name or Pilgrims is empty, the slip says `Write the name and the pilgrims`. The other choices are kept all the same.

**Start again** puts the whole form back to its first values, and the slip with it.

**Example.** Type the name `Savitri`: `Savitri, 2 pilgrims, Fan room, Morning`. Now change Pilgrims to `4` and tick Ground floor: `Savitri, 4 pilgrims, Fan room, Morning, ground floor`.
