**Write `gateRegister(addresses)`: find the port of every web address and count how many different "doors" (host and port together) were used.**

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

It returns an object `{ ports, doors }`: `ports` is an array with the port of every address, in order, and `doors` is how many different doors were knocked at.

The program around your function reads the addresses and prints the result. If you use `new URL(...)`: its `port` is the empty text when the port is the scheme's own.
