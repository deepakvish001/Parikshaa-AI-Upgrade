export default function HostelLists({ students }) {
  if (students.length === 0) return <p className="empty">No students yet</p>;

  // A Set keeps each name once, in the order first seen.
  const hostels = [...new Set(students.map((student) => student.hostel))];

  return (
    <div className="hostels">
      {hostels.map((hostel) => {
        const group = students.filter((student) => student.hostel === hostel);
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
