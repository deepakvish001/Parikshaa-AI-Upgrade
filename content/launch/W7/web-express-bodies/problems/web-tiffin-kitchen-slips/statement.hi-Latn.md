Telephone par aaye order counter ke board par chalk se likhe jaate hain. Shaam ko Ganesh unhe apne phone me type karta hai, har order ki ek line, aur ye slip kitchen ko bhejta hai. Kitchen ko har area ke tiffin jode hue chahiye. Wo board ki photo bhi bhejta hai, taaki type karne me galti ho to pata chal jaaye. Server sirf JSON padhta hai, isliye dono par `500` aata hai.

**`server.js` me slips aur photos ko chalu karo.** Slips `text/plain` ban kar aati hain, photos `image/png` ban kar; type check karne ki zaroorat nahi.

| Request | Status | Jawab |
|---|---|---|
| `POST /slips`, slip ke text ke saath | `200` | har area ke tiffin, jode hue |
| `POST /photos`, ek photo ke saath | `201` | uska `id` (1, 2, 3 aur aage) aur `bytes` me uska size |
| `GET /photos/1` | `200` | wahi bytes, type `image/png` ke saath |
| `GET /photos/9`, aisi photo nahi hai | `404` | `{"error": "No such photo"}`, jaise abhi |

- Ek line me area, colon aur ek poora number hota hai. Dono ke aas-paas ke space nahi gine jaate, aur khaali lines chhod di jaati hain.
- Kuch phone line ko `\n` se khatam karte hain, kuch `\r\n` se. Dono ka jawab ek hi hai.
- Photo 2 MB tak ki ho sakti hai. Checks picture ki jagah thoda text bhejte hain: aapke server ke liye sab kuch bytes hai, aur har ek byte waapas aana chahiye.

**Example.** Ye slip

```text
Camp: 12
Baner: 5
Camp: 8
```

`{"Camp": 20, "Baner": 5}` deti hai. 14 bytes ki photo, jo sabse pehle bheji gayi, `{"id": 1, "bytes": 14}` deti hai.
