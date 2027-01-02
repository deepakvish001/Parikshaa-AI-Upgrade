import { isIPv4, isIPv6 } from "node:net";

/**
 * The key a per-address limit counts under: an IPv4 address as it is, and an IPv6 address by its /64. One host is
 * given a whole /64 (Indian mobile networks hand one to each phone), so counting its addresses one by one would let it
 * pass any per-address limit by changing the last 64 bits. An IPv4 address written as IPv6 (::ffff:a.b.c.d) is the
 * IPv4 one. Anything else (a test's made-up address) is kept as it is.
 */
export function addressKey(address: string): string {
  const bare = address.replace(/%.*$/, "");
  if (isIPv4(bare)) return bare;
  if (!isIPv6(bare)) return address;
  const groups = ipv6Groups(bare);
  const mapped = groups.slice(0, 5).every((g) => g === 0) && groups[5] === 0xffff;
  if (mapped) return `${groups[6]! >> 8}.${groups[6]! & 0xff}.${groups[7]! >> 8}.${groups[7]! & 0xff}`;
  return `${groups
    .slice(0, 4)
    .map((g) => g.toString(16))
    .join(":")}::/64`;
}

/** The eight 16-bit groups of a valid IPv6 address (with `::` and a trailing IPv4 part spelled out). */
function ipv6Groups(address: string): number[] {
  const toGroups = (part: string): number[] =>
    part === ""
      ? []
      : part.split(":").flatMap((piece) => {
          if (piece.includes(".")) {
            const [a, b, c, d] = piece.split(".").map(Number) as [number, number, number, number];
            return [(a << 8) | b, (c << 8) | d];
          }
          return [parseInt(piece, 16)];
        });
  const [head = "", tail] = address.split("::") as [string, string | undefined];
  const front = toGroups(head);
  if (tail === undefined) return front;
  const back = toGroups(tail);
  return [...front, ...new Array<number>(8 - front.length - back.length).fill(0), ...back];
}
