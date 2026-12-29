**Find why large uploads run out of memory and one report stops all screens, and repair it; every other answer must stay as it is.** The union writes:

"Every month our offices hand in the guest register, for the police. On the 1st they all send at once, and our little computer says 'out of memory' and the app is gone. And when somebody presses 'Seen twice' on a long register, every other screen stands still."

**How the app should work**

- A line is one guest: `2026-10-02|Cardamom Rest|Anil Kapoor|4417|India`, the 4417 being the ID card's last digits.
- `POST /api/registers/2026-11` takes the text and answers `201` and `{"month": "2026-11", "guests": 200, "abroad": 57}`. `GET` gives it back, letter for letter.
- **What has come is in the folder `registers/`, under any name, before the rest is there.** A register that breaks off leaves the month's old one as it was. Over 50 MB: `413`.
- `GET /api/registers/2026-10/twice` lists who came more than once, by first visit: `{"name": "Anil Kapoor", "lines": [1, 5, 9]}`. Same guest means same digits and same name; capitals and extra spaces don't count. At most 10 looks per guest: `looks` in `GET /ops` counts them.

Fixed: `sender.js`, a slow office for trying out (`POST /ops/send {"guests": 200}`; it sends on only when something new is in `registers/`), `book.js`, the October register, the style sheet.
