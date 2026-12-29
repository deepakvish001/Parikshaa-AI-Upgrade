**`server.js` me do rules jodo:** band kitchen order na le, aur anjaan address ko JSON `404` mile. Abhi "Close" ke baad bhi orders aate hain, aur galat address par app ko HTML milta hai. Jo routes hain wo sahi hain. Kitchen aur uske orders `kitchen.js` me hain, use badal nahi sakte.

**Jab kitchen band ho**

| Request | Status | Jawab |
|---|---|---|
| `POST /orders` | `503` | `{"error": "The kitchen is closed"}` |
| uske neeche koi bhi `POST`, jaise `/orders/1/extra-roti` | `503` | wahi error |
| baaki sab routes | pehle jaisa | pehle jaisa |

Mana ki gayi request se kuch nahi badalta: na order judta hai, na roti. `503` sabse pehle aata hai, bina naam wale order par bhi aur `/orders/1/extra-dal` par bhi, jiska koi route nahi. `POST /kitchen/open` ke baad orders phir se liye jaate hain.

**Baaki jis request ko koi route nahi leta**, method koi bhi ho, kitchen khula ho ya band: `404` aur `{"error": "Nothing at GET /menus?day=2"}`, jisme method aur poora address ho, jaisa aaya tha. Jo `404` route khud deta hai, `{"error": "No such order"}`, wo waisa hi rehta hai.

**Example.** `POST /kitchen/close` ka jawab `{"open": false}` hai. Phir `POST /orders` me

```json
{"name": "Sameer Tambe", "rotis": 5}
```

bhejne par `503` milta hai, aur `GET /orders` abhi bhi purani list dikhata hai.
