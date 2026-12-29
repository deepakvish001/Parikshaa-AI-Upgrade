**`index.html` me aisa karo ki browser dono pictures ke liye sahi file le.**

**Banner** (class `banner`) ko phone par doosri drawing chahiye:

- `<img>` ko ek `<picture>` ke andar rakho. `<img>` wahi rahe: `banner-wide.svg` aur uska `alt`.
- Screen width 600 px ya usse kam ho to `banner-tall.svg` dikhe. Ye shart ek `<source>` par `media` me likho.

**Bridge** (class `view`) ek hi drawing hai, teen files me. Iska `src` `bridge-800.svg` hi rahe.

- `srcset` me har file apni width ke saath:

| File | Width |
|---|---|
| `bridge-400.svg` | `400w` |
| `bridge-800.svg` | `800w` |
| `bridge-1600.svg` | `1600w` |

- `sizes` batata hai ki kitni jagah milegi: `600px` tak ki screen par `100vw`, baaki sab par `50vw`. Isi order me likho, `max-width` ke saath.

`style.css` ye jagah pehle se banata hai. Preview shayad extra files na dikhaye; Submit dikhata hai.

Example: 600 px chaudi screen par lamba banner, 601 px wali par chauda.
