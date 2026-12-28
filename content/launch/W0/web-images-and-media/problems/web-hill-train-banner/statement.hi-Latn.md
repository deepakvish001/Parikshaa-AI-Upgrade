Phone par Devkoti Hill Train ka banner ek patli patti ban jaata hai, aur usme train cheenti jitni dikhti hai. Pul ki picture ki dikkat alag hai: phone aur badi screen, dono ko wahi ek file milti hai. **`index.html` me aisa karo ki browser dono pictures ke liye sahi file le.**

**Banner** (class `banner`) ko phone par doosri drawing chahiye:

- `<img>` ko ek `<picture>` ke andar rakho. `<img>` waisa hi rahe: `banner-wide.svg` aur uska `alt`.
- Screen ki width 600 px ya usse kam ho, to `banner-tall.svg` dikhe. Ye shart ek `<source>` par `media` me likho.

**Pul** (class `view`) ek hi drawing hai, teen files me. Iska `src` `bridge-800.svg` hi rahe.

- `srcset` me har file apni width ke saath ho:

| File | Width |
|---|---|
| `bridge-400.svg` | `400w` |
| `bridge-800.svg` | `800w` |
| `bridge-1600.svg` | `1600w` |

- `sizes` batata hai ki use kitni jagah milegi: `600px` tak ki screen par `100vw`, baaki sab par `50vw`. Isi order me likho, `max-width` ke saath.

`style.css` ye jagah pehle se bana deta hai. Ho sakta hai preview extra files na dikhaye; Submit dikhata hai.

Example: 600 px chaudi screen par lamba banner dikhta hai, 601 px wali par chauda.
