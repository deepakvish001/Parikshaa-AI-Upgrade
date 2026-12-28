export default function HostelLists({ students }) {
  // Your code: a section for each hostel, in place of this one long list.
  return (
    <div className="hostels">
      <section className="hostel">
        <h2>Everyone</h2>
        <ul>
          {students.map((student) => (
            <li key={student.id}>{student.name}, {student.grade}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
