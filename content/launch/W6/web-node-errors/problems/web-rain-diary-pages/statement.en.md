At the weather post of Kalgaon every day has its own page in the rain diary: a text file in the month's folder. **Finish the program `diary.js`.** It is called in two ways:

```
node diary.js new july/14.txt "12 mm, fog till noon"
node diary.js show july/14.txt
```

`new` makes the page with that text and prints `written: july/14.txt`. `show` prints the page's text. Both end with exit code 0.

Three failures are expected. Each prints **one line on standard error** and nothing on standard output:

| Failure | Line | Exit code |
|---|---|---|
| `new`: a page or folder of that name is there | `already there: july/13.txt` | 3 |
| `show`: there is no such page | `no such page: july/20.txt` | 4 |
| `show`: it is a folder | `a folder, not a page: july` | 5 |

- Another keeper may write the page just before your program does, even right after it looked. Then their text stays and yours is `already there`. The given `other-keeper.js` plays this keeper.
- **Any other failure** goes through as Node's own error: its code can be read on standard error, none of the three lines is printed, and the exit code is 1. Examples: `new` in a missing folder, or a path through a page: `july/13.txt/noon`.
