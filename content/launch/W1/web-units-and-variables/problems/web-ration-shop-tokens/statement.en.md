The ration shop shows its tokens on a screen: large at the counter, normal in the line, small for those already served. All of them are the same `.token`, only bigger or smaller. **In `style.css`, write the size of the tokens so that each one keeps the same shape at every size.** The HTML and `page.css` are fixed.

The letters are measured against the text **around** the token:

| Class | Letters |
|---|---|
| `.token` | 0.8 times |
| `.token` with `.token-small` | 0.7 times |
| `.token` with `.token-large` | 2.4 times |

Everything else is measured against the token's **own** letters:

- Padding: 0.25 times above and below, 0.75 times at the left and right.
- Radius of the corners: 0.5 times.
- The icon, `.token-icon`: 1.25 times, both wide and high.
- The space between the icon and the number: 0.5 times.

The text around most tokens is `20px`. One token stands in the yellow heading, where the text is `40px`. The same rules hold there, and on a phone.

Example: a normal token in 20px text has letters of 16px, padding of 4px and 12px, corners of 8px, an icon of 20px and a space of 8px. The large token has letters of 48px and an icon of 60px.
