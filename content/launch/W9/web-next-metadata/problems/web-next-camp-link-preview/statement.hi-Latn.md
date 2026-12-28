Koi camp ka link family group me bhejta hai. Achha link wahan ek card dikhata hai: picture, title, ek line ka text. Hamara sirf address dikhata hai. Har camp ke page ko uska card do, aur search ko batao ki ye ek event hai.

**Card**, `app/camps/[slug]/page.tsx` me, `/camps/nashik` ke liye:

| Field | Value |
|---|---|
| `og:title` | `Blood donation in Nashik` |
| `og:description` | camp ka `text` |
| `og:type` | `website` |
| `og:site_name` | `Raktdaan Camp` |
| `og:url` | `https://raktdaan.example/camps/nashik` |
| `og:image` | `https://raktdaan.example/pictures/nashik.svg` |

Phones ko poore addresses chahiye. Site ka address, `SITE`, ek hi baar do, `app/layout.tsx` me.

**Event** page me ek `<script type="application/ld+json">` hai. Usme ek JSON object hai: `@context` `https://schema.org`, `@type` `Event`, `name` title jaisa, `startDate`, `endDate`, ek `location` (`@type` `Place`, hall uska `name`) aur ek `organizer` (`@type` `Organization`, host uska `name`).

Hosts apne naam khud likhte hain, aur unme kuch bhi ho sakta hai. Naam kabhi page ki HTML ka hissa nahi banna chahiye. Data me wo phir bhi wahi naam rahe, har `<` aur `&` ke saath.

**Example.** Nashik ke data me `startDate` `2027-01-10T09:00:00+05:30` hai.
