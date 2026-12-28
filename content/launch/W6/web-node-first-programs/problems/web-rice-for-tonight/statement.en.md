Raju cooks rice for the students of Sarayu hostel, and for the guests who stay that night. The numbers are different every evening, so they are not written in the program. They are given when it starts:

```
node rice.js 84 12
```

The first number is the students, the second is the guests. **Write `rice.js`** so that this command prints:

```
Plates: 96
Rice: 14400 g
```

Everyone gets one plate, and a plate needs 150 g of rice.

**Where the words are.** Node keeps the words of the command in a list, `process.argv`. For the command above it holds something like this:

```
[ '/usr/bin/node', '/home/raju/rice.js', '84', '12' ]
```

The first two are always there: Node itself, and the path of your file. Your own words start at place 2. Each of them is **text**, as you can see from the quotes. The starter prints the list, so that you can look at it.

**What may come**

- Each word that is given is a whole number, 0 or more. In the holidays there may be 0 students and some guests.
- The number of students is always given.
- The guests may be left out, as in `node rice.js 71`. Then there are no guests.

Print only the two lines, not the list.
