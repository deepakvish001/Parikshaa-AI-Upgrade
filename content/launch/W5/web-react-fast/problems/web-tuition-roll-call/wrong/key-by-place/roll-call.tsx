import { memo, useCallback, useState } from "react";
import StudentRow from "./student-row";
import { lastFive, students, type Mark } from "./students";

/** Today's marks by the student's id. A student who is not here has no mark. */
type Marks = Record<string, Mark>;

/** A row that is drawn again only when one of its props is another one. */
const Row = memo(StudentRow);

/** The past does not change during the roll call, so it is read once. */
const weeks = new Map(students.map((student) => [student.id, lastFive(student.roll)]));

export default function RollCall() {
  const [marks, setMarks] = useState<Marks>({});
  const [search, setSearch] = useState("");
  const [remark, setRemark] = useState("");

  const words = search.trim().toLowerCase();
  const shown = students.filter((student) => student.name.toLowerCase().includes(words));
  const count = (mark: Mark) => Object.values(marks).filter((given) => given === mark).length;

  // It works from the marks React hands it, so one function is right for ever.
  const giveMark = useCallback((id: string, mark: Mark) => {
    setMarks((old) => {
      const next = { ...old };
      if (next[id] === mark) delete next[id];
      else next[id] = mark;
      return next;
    });
  }, []);

  function markRest() {
    const next = { ...marks };
    for (const { id } of students) next[id] ??= "present";
    setMarks(next);
  }

  return (
    <div className="roll-call">
      <div className="desk">
        <label className="field">
          Find a student
          <input value={search} onChange={(event) => setSearch(event.target.value)} />
        </label>
        <label className="field">
          Remark for the class
          <input value={remark} onChange={(event) => setRemark(event.target.value)} />
        </label>
        <button type="button" id="rest" onClick={markRest}>Rest present</button>
      </div>

      <div className="sums">
        <p id="totals">
          Present {count("present")}, late {count("late")}, absent {count("absent")}, not marked {students.length - Object.keys(marks).length}
        </p>
        <p id="slip">{remark.trim() === "" ? "No remark yet" : `Remark: ${remark.trim()}`}</p>
      </div>

      {shown.length === 0 && <p id="nobody">No student with this name</p>}
      <ul className="students">
        {shown.map((student, index) => (
          <Row key={index} student={student} week={weeks.get(student.id)!} mark={marks[student.id]} onMark={giveMark} />
        ))}
      </ul>
    </div>
  );
}
