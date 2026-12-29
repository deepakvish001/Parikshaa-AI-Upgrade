**Mend `rooms.js` and `students.js`.** A hostel office has two desks, one for rooms and one for students. Each needs the other, and since the two files were joined the program stops before it takes a single order:

```
ReferenceError: Cannot access 'beds' before initialization
```

**Mend `rooms.js` and `students.js`.** The nearly empty `register.js` is there for what both of them need. `node desk.js` then takes its orders one after the other:

```
node desk.js "free A-2" "in Farida A-2" "cot A-2" "in Farida A-2" "out Kabir" "free A-2"
Register opened
A-2: 0 free
A-2 is full
A-2 gets a cot
Farida moves into A-2
Kabir leaves A-2
A-2: 1 free
```

**The rules**

- `openRegister()` in the read-only `book.js` takes out the big register and prints `Register opened`. This line comes **exactly once** in a run, before the first answer.
- Both desks work on the same register. A cot added at one desk is a free bed at the other, and a student who moves in or leaves counts at once.
- `rooms.js` still gives `freeBeds` and `addCot`, `students.js` still gives `moveIn` and `moveOut`, with the same answers as now. Also `No room C-9` and `No student Asha`.
- `desk.js` imports `rooms.js` first. The night desk's program imports `students.js` first. **Both must work.**
