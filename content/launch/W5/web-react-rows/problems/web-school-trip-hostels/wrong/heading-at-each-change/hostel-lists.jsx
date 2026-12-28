export default function HostelLists({ students }) {
  if (students.length === 0) return <p className="empty">No students yet</p>;

  const groups = [];
  for (const student of students) {
    const last = groups.at(-1);
    if (last && last[0].hostel === student.hostel) last.push(student);
    else groups.push([student]);
  }

  return (
    <div className="hostels">
      {groups.map((group) => {
        const hostel = group[0].hostel;
        return (
          <section className="hostel" key={group[0].id}>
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
