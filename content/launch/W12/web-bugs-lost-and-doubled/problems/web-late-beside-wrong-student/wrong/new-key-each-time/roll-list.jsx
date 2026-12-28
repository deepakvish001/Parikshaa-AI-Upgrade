import StudentRow from "./student-row";

export default function RollList({ students, onRemove }) {
  if (students.length === 0) return <p className="waiting">Nobody is on this list.</p>;
  return (
    <ol className="register">
      {students.map((student, index) => (
        <StudentRow key={Math.random()} line={index + 1} student={student} onRemove={onRemove} />
      ))}
    </ol>
  );
}
