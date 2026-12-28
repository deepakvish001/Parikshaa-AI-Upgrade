export default function VolunteerRow({ volunteer, here, onToggle }) {
  return (
    <li className={here ? "volunteer here" : "volunteer"}>
      <label>
        <input type="checkbox" checked={here} onChange={onToggle} />
        {volunteer.name}
      </label>
      <span className="year">{volunteer.year}</span>
      <span className="status">{here ? "Present" : "Absent"}</span>
    </li>
  );
}
