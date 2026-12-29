**Har camp ke page ko link preview card do aur search engines ko batao ki ye ek event hai.** Abhi share kiya link sirf address dikhata hai.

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

Hosts apne naam khud likhte hain, isliye naam me kuch bhi ho sakta hai. Naam kabhi page ki HTML ka hissa nahi banna chahiye. Data me wo phir bhi wahi naam rahe, har `<` aur `&` ke saath.

**Example.** Nashik ke data me `startDate` `2027-01-10T09:00:00+05:30` hai.
