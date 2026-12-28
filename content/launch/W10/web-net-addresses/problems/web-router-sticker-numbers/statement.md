Every machine in a cyber cafe has a sticker with its IPv4 address, such as `192.168.1.20`. Some stickers are old, and the boy who types them into a list makes mistakes. Tell him which texts are good addresses.

A text is a **good address** when all of this is true:

- It has exactly four parts, with one dot between two neighbours and no other dots.
- Each part has one or more of the digits `0` to `9`, and nothing else.
- Each part is a number from 0 to 255.
- No part has an extra `0` in front. The part `0` alone is fine; `00` and `07` are not.

The whole text must have this form. A space anywhere makes it wrong. The text may also be empty, and that is not a good address.

**Write `isPlainAddress(text)`.** It returns `true` for a good address and `false` for every other text.

The program around your function reads the texts, takes off the double quotes around them, and prints `yes` or `no`. This is the plain form written on stickers and in settings. Some programs also accept other ways to write an address; here they are wrong.
