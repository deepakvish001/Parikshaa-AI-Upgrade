Film songs lie on one main server far away. To be quick, the company has `s` **shops**, servers in different places, and each keeps copies of some songs. People in `m` towns ask for songs.

`delay[i][j]` is the time in ms for a request from town `i` to shop `j` and back. `origin[j]` is the time for shop `j` to fetch one song from the main server. Every shop has room for `room` songs. At first all shops are open and empty.

**A request** of a town for a song goes to the **open** shop with the smallest delay for this town; among equal delays the shop with the smaller number wins. It does not matter whether that shop has the song.

- The shop has it: a **hit**. The time is the delay.
- It does not: a **miss**. The shop fetches the song and keeps it. The time is the delay plus the shop's `origin`. If its room is full, it first throws away the song that has not been asked for at this shop for the longest time.

Hits and misses both count as asking. Each shop looks only at its own songs and requests.

**A shop can close and open again.** While it is closed it gets no requests, but it keeps its songs and still knows the order in which they were asked for. Closing a closed shop or opening an open one changes nothing.

**Write the class `Shops`** with

- `constructor(delay, origin, room)`: the arrays as above; towns and shops are counted from `0`.
- `setOpen(shop, open)`: `open` is `true` or `false`.
- `get(town, song)`: returns `[shop, hit, ms]`, where `hit` is `true` or `false`, or `null` when all shops are closed.

This is one simple way to choose a server and to make room. Real networks of this kind (a **CDN**) also look at load, and at how long a copy may be used. The program around your class reads the events and prints.
