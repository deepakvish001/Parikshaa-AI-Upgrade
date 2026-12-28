## The idea

The list is flat, but the page has two levels: hostels, and students in each hostel. So first change the shape of the data, then draw it. Two levels of data become a `map` inside a `map`.

## Step by step

**1. Find the hostels, each one once.** A `Set` drops what it has already seen and keeps the order in which things came in:

```jsx
const hostels = [...new Set(students.map((student) => student.hostel))];
```

For Rishikesh this gives Alaknanda, Bhagirathi, Mandakini.

**2. Pick the students of one hostel.** Do this inside the outer `map`:

```jsx
const group = students.filter((student) => student.hostel === hostel);
```

`filter` makes a new array and keeps the order. The count is simply `group.length`, so heading and list always agree.

**3. Draw both levels.** Each level has its own key: the hostel's name on the `section`, the student's `id` on the `li`. A name would not do there, as two students called Heena go to Hampi.

A loop that puts students into a `Map`, hostel by hostel, is just as right. It walks the list only once, which matters for thousands of students, not for a school bus.

## Common mistakes

- **A new heading at each change of hostel.** That works only on a sorted list. Here Alaknanda would come up twice.
- **Hostels sorted by name.** Rishikesh looks right by luck. In Hampi, Virupaksha has to be first.
- **Groups kept outside the component.** They are never emptied, so Hampi also shows the hostels of Rishikesh.
- **`1 students`.** Look at the count before you write the word.

## The whole solution

[[code-tabs]]
