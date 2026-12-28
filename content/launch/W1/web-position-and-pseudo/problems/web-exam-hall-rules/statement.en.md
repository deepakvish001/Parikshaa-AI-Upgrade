The rules for Hall 3 hang on the notice board. All the marks look alike, so nobody sees where the "Do not" part begins. **Give the marks of the lists their own look in `style.css`.**

The HTML is fixed: two numbered lists `.rules`, and one list `.never`.

- The numbers of `.rules` are bold and in `var(--ink)`, a blue.
- The marks of `.never` are the character `✕` with a space after it, not dots. They are bold and in `var(--stamp)`, a red.
- Both colours are set at the top of `style.css`. Use them by these names.
- The text of every rule stays as it is: the dark colour `#2f2a24` and the normal weight `400`. The words that are bold now stay bold.
- The marks must stay the list's own marks. Do not switch them off, and do not add numbers or crosses before the text in some other way. The second list begins at 5, and it must go on doing so.
- When a rule takes two lines, the second line starts under the text, not under the mark, also on a phone of 320 px. Keep the space at the left of the lists.

For example, in rule 5 only the "5." turns blue. Its text stays dark, and "15 minutes" stays bold.
