**`cookieLine(cookies, scheme, host, path)` likho, jo wo `Cookie: ` line banaye jo browser request ke saath bhejta hai.** Cookie ek chhota text `name=value` hai jo server ne pehle diya tha.

Har rakhi hui cookie ke paanch hisse hain:

- `pair`: uska text `name=value`
- `domain`: ek host ka naam
- `wide`: kya cookie `domain` ke neeche wale hosts ke liye bhi hai
- `path`: `/` se shuru hota hai
- `secure`: kya wo sirf `https` par ja sakti hai

Request mein scheme (`http` ya `https`), host aur path hota hai. Cookie tab saath jaati hai jab **teeno** fit hon:

1. **Host.** Request ka host `domain` ke barabar hai. `wide` cookie har us host par bhi fit hai jo dot aur uske baad `domain` par khatam hota hai: `zila.example` ki cookie tab `tax.zila.example` aur `a.tax.zila.example` par fit hai, par `myzila.example` par nahi.
2. **Path.** Request ka path cookie ke path ke barabar hai; ya wo cookie ke path se shuru hota hai, aur cookie ka path `/` par khatam hota hai ya request ke path ka agla character `/` hai. Isliye `/form` `/form` aur `/form/new` par fit hai, par `/forms` par nahi. Aur `/form/` `/form` par fit nahi hai.
3. **Scheme.** `secure` cookie ko `https` chahiye.

**Kram.** Lambe path (zyada characters) wali cookies pehle aati hain. Path barabar lambe hon to purani cookie pehle.

`cookies` in paanch hisson wale objects ka array hai, sabse purani pehle. Line `Cookie: ` aur fit hone wali cookies ke pairs `; ` se jod kar return karo. Koi cookie fit na ho to `none` return karo.

Ek hi naam ki do cookies saath ja sakti hain: domain ya path alag ho to ye aam baat hai. Paths mein bade chhote letters alag maane jaate hain. Ye chhota roop hai: yahan cookies khatam nahi hoti, hosts hamesha naam hain, IP address kabhi nahi, aur doosri sites wale rules chhode gaye hain.
