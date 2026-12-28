At the library's desk a clerk makes cards for new members. `join.js` asks and prints, but it believes everything it is told. **Finish `join.js`.** It asks these four questions, in this order and with exactly these words, each with one space at its end:

| Question | A right answer |
|---|---|
| `Name: ` | not empty |
| `Village: ` | not empty |
| `Phone: ` | exactly ten digits, nothing between them |
| `Print the card? (y/n) ` | `y` or `Y` prints the card, anything else does not |

Spaces around an answer do not count. After a wrong name, village or phone it says what is wrong, in your own words, and **asks the same question again**, as often as needed. The words of a question, such as `Phone: `, appear only where it is asked, not in a complaint.

After a yes, **standard output** holds the card and nothing else, and the exit code is **0**:

```
MEMBER CARD
Meera Kumari, Rampur
Phone 98765 43210
```

The phone is printed as five digits, a space, five digits. **All questions and complaints go to standard error**, so that `node join.js >> cards.txt` adds only cards to the file.

**No card:** if the last answer is not a yes, or if the input ends before all four questions are answered, standard error gets one more line in your own words, standard output stays empty, and the exit code is **1**.

A clerk who is in a hurry types all the answers **before** they are asked, or keeps them in a file, one on each line: `node join.js < answers.txt`. Then too every answer belongs to the next question.
