At the driving test office people press their token number, and a slip comes into the tray. The slip is right for one person only. **Change the component `ResultSlip` in `result-slip.jsx` so that it is right for everybody, and for nobody.** The page around it, `test-office.jsx`, is given.

`ResultSlip` gets one prop, `candidate`. It is an object like `{ name: "Farida", came: true, marks: 17 }`, or `null` when nobody is chosen.

- **Nobody:** nothing at all comes into the tray, not even an empty slip. The rest of the page stays. A component may return `null`, and then React draws nothing for it.
- **`came` is false:** the slip has the `name`, and `Absent` in the line `result`. There is no line `marks`.
- **`came` is true:** the slip has the `name`, the `marks` like `17 of 20`, and `Passed` or `Failed` in the line `result`. **12 marks or more** is a pass. A person can come and get 0 marks.

`slip`, `name`, `marks` and `result` are the classes in the file. Keep them.

At the moment **Clear the tray** makes the whole page go blank. Try it.

**Example.** Token 14 is Joseph, who did not come: his slip says `Joseph` and `Absent`. Token 15 is Farida: `Farida`, `17 of 20`, `Passed`.
