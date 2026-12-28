import { useState } from "react";
import StudentRow from "./student-row";

export default function RollList({ students, onRemove }) {
  const [notes, setNotes] = useState({});
  if (students.length === 0) return <p className="waiting">Nobody is on this list.</p>;
  return (
    <ol className="register">
      {students.map((student, index) => (
        <StudentRow key={index} line={index + 1} student={student} note={notes[student.roll] ?? ""} onNote={(text) => setNotes({ ...notes, [student.roll]: text })} onRemove={onRemove} />
      ))}
    </ol>
  );
}
