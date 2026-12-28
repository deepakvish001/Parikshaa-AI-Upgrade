A housing society has many buildings, and each building has numbered doors. The guard writes in his register which door every visitor knocks at. A server on the internet works in a similar way: the **host** is the building and the **port** is the number of the door.

An address looks like this. The parts in square brackets may be missing:

`scheme://host[:port][rest]`

The host ends before the first `:`, `/`, `?` or `#` after `://`, or at the end of the address. If a `:` follows the host at once, the digits after it are the port. The rest begins with `/`, `?` or `#`; anything may stand in it, also a `:`, and it never changes the port.

When no port is written, the scheme has its own:

| Scheme | Port |
|---|---|
| `http` | 80 |
| `https` | 443 |
| `ws` | 80 |
| `wss` | 443 |
| `ftp` | 21 |

Two addresses knock at the **same door** when their hosts are the same and their ports are the same. In a host, capital and small letters mean the same. The scheme itself is not a part of the door.

**Write `gateRegister(addresses)`.** It returns an object `{ ports, doors }`: `ports` is an array with the port of every address, in order, and `doors` is how many different doors were knocked at.

The program around your function reads the addresses and prints the result. If you use `new URL(...)`: its `port` is the empty text when the port is the scheme's own.
