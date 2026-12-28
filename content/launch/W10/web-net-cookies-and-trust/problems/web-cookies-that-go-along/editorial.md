## Problem

**For each request, which stored cookies fit its host, path and scheme, and in which order do they go?**

```text
Input                                      Output
4 4                                        Cookie: draft=5; lang=hi; seat=7
lang=hi zila.example wide / any            Cookie: lang=hi; pass=q9
seat=7 tax.zila.example exact / any        Cookie: lang=hi
draft=5 tax.zila.example exact /form any   none
pass=q9 zila.example exact / secure
https tax.zila.example /form/new
https zila.example /
http zila.example /help
https gaon.test /
```

`draft` is the youngest of the three, but its path is the longest, so it stands first. `lang` and `seat` both have `/`, so age decides.

## Understand The Problem

- `wide` means that the server wrote a `Domain` attribute; without it the cookie is for one host only.
- A cookie never goes to a host above its domain.
- The server sees only names and values, not the domain or the path.

> **Note:** In the browser's tools, Application then Cookies shows the columns Domain, Path and Secure. A domain with a dot in front is a wide one. The rules are in RFC 6265, section 5. It only recommends the order, so a server should not depend on it.

## Coming Up With The Solution

### Example 1: the shop next door

A wide cookie of `mela.test` with path `/toys`, and the request `https://hall.mela.test/toys/cars`. The host ends with `.mela.test`: it fits. The path begins with `/toys` and the next character is `/`: it fits. For `/toyshop` the next character is `s`, so the cookie stays.

**Why this example?** Here the same beginning fits once and fails once.

### Brute force

Check all cookies and pick the longest path among the fitting ones again and again. With 300 cookies that is up to 90,000 steps for each request.

### Optimal

Three checks are enough. Host: equal, or wide and ending with a dot and the domain. Path: equal, or a beginning that stops at a `/`. Scheme: `https` for secure cookies. Then sort the fitting ones by the length of the path. The input stands in order of age, and a stable sort keeps that order for equal lengths.

## Writing The Solution

Read the input, call `cookieLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · c log c) and the extra space is O(c).

Common mistake: Checking only the letters at the end of the host. Then `myzila.example` receives the cookies of `zila.example`, and a stranger may read them.

**Names and paths have borders, the dot and the slash; compare only at the borders.**
