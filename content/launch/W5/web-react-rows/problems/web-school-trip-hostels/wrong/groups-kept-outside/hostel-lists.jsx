const groups = {};

export default function HostelLists({ students }) {
  if (students.length === 0) return <p className="empty">No students yet</p>;

  for (const student of students) {
    groups[student.hostel] ??= [];
    if (!groups[student.hostel].includes(student)) groups[student.hostel].push(student);
  }

  return (
    <div className="hostels">
      {Object.keys(groups).map((hostel) => {
        const group = groups[hostel];
        return (
          <section className="hostel" key={hostel}>
            <h2>{hostel}: {group.length} {group.length === 1 ? "student" : "students"}</h2>
            <ul>
              {group.map((student) => (
                <li key={student.id}>{student.name}, {student.grade}</li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
