A shop hangs a licence on its wall. It is signed by an office. You may not know that office, but it has a paper of its own, signed by a higher office, and so on, until you reach an office you already trust. When you open an `https` page, your browser checks the server in the same way. The papers are called **certificates**.

You get the name of the host you want to visit, today's day number `now`, the shop's licence, a pile of office papers and the names of the offices you trust.

- The **licence** has a first and a last day, the name of the office that signed it, and a list of host names.
- An **office paper** has the office's own name, the name of the office that signed it, a first and a last day, `yes` or `no` for "may this office sign others?", and a **limit**: a number, or `-` for no limit.

The pile is in no order. One office can have several papers, signed by different offices or for different days. Two papers with the same name belong to the same office. (A real browser also checks each signature with mathematics. Here you may believe who signed.)

**Dates.** A paper is valid today if `now` is from its first to its last day, both included.

**Names.** A name on the licence fits the host if both are equal, without case. If the name starts with `*.`, the star stands for exactly **one** part of the host, up to its first dot: `*.bazaar.example` fits `chai.bazaar.example`, but neither `bazaar.example` nor `a.chai.bazaar.example`. A star anywhere else has no such power.

**Chain.** A chain starts with the licence. If its signer is a trusted office, the chain is complete. If not, put a paper of that signer from the pile next, look at who signed this paper, and go on in the same way. Every office paper in the chain must

- be valid today,
- say `yes`, and
- keep its limit: the number of office papers **between it and the licence** is at most the limit. The licence and the paper itself are not counted. So a paper with limit `0` can only come directly behind the licence.

A trusted office needs no paper: it is trusted by its name alone. The length of a chain is the licence plus the office papers in it.

**Write `checkShop(host, now, licence, papers, trusted)`.** Return the first of these texts that is true:

1. `wrong name`: no name on the licence fits the host.
2. `wrong date`: the licence is not valid today.
3. `no trusted chain`: no complete chain exists.
4. Otherwise `ok L`, where `L` is the length of the **shortest** complete chain.

`licence` is `{from, to, signer, names}`, `papers` is an array of `{name, signer, from, to, maySign, limit}` with `maySign` `true` or `false` and `limit` a number or `null`, and `trusted` is a `Set` of names. The program around your function reads the cases and prints the results.
