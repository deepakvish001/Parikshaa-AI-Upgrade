A district has many offices, and each gives visitors small tokens. At the next visit you show the tokens that belong to that office, and only those. Browsers do this with **cookies**: small texts `name=value` that a server gave earlier. With every request the browser decides which of them go along.

Each stored cookie has five parts:

- `pair`: its text `name=value`
- `domain`: a host name
- `wide`: whether the cookie is also for the hosts below `domain`
- `path`: starts with `/`
- `secure`: whether it may travel only over `https`

A request has a scheme (`http` or `https`), a host and a path. A cookie goes along when **all three** fit:

1. **Host.** The request's host is equal to `domain`. A `wide` cookie also fits every host that ends with a dot followed by `domain`: a cookie of `zila.example` then fits `tax.zila.example` and `a.tax.zila.example`, but not `myzila.example`.
2. **Path.** The request's path is equal to the cookie's path; or it begins with the cookie's path, and the cookie's path ends with `/` or the next character of the request's path is `/`. So `/form` fits `/form` and `/form/new`, but not `/forms`. And `/form/` does not fit `/form`.
3. **Scheme.** A `secure` cookie needs `https`.

**Order.** Cookies with a longer path (more characters) come first. With equally long paths, the older cookie comes first.

**Write `cookieLine(cookies, scheme, host, path)`.** `cookies` is an array of objects with the five parts, the oldest first. Return the line `Cookie: ` and the pairs of the fitting cookies joined by `; `. If no cookie fits, return `none`.

Two cookies with the same name can both go along: that is normal when their domain or path differs. Paths are compared with capital and small letters. This is a small version: cookies here do not end, hosts are names and never IP addresses, and rules about other sites are left out.
