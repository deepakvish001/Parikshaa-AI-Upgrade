Sunrise Ladies PG puts a notice on its page. It has a long station name, email and web link, and many readers set big text on their phones. So the page shows the notice twice: in `.small-text` for Asha, and in `.big-text` for Meera, where all text is twice as big. **In `style.css`, change the rules under the comment so that both copies work.** The HTML and `page.css` are fixed.

- Nothing runs out of the notice `.notice`: not the station name `.place-name`, not the links in `.contact-text`, not the buttons.
- All text can be read. Nothing is cut off, and no dots stand for the rest.
- A word breaks only when it is longer than a whole line. Ordinary words such as "kitchen" always stay whole.
- The text of a badge `.badge` is `14px` in the small copy and `28px` in the big one. For a button `.btn` it is `16px` and `32px`.
- A badge is at least `28px` high and a button at least `44px`. With one line of text the small copy has exactly these heights. When the text needs more room, the box grows around it.
- The page never scrolls sideways, at any width from `320px` up.

Example: on a phone, the text of Meera's second button takes several lines, and the button holds them all.
