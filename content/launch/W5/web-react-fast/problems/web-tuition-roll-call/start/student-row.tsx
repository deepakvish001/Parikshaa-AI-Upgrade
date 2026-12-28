import type { Mark, Student } from "./students";
import { useDrawn } from "./meter";

interface Props {
  student: Student;
  /** The marks of the last five classes. */
  week: readonly Mark[];
  /** Today's mark, if there is one. */
  mark?: Mark;
  onMark: (id: string, mark: Mark) => void;
}

const choices: { mark: Mark; text: string }[] = [
  { mark: "present", text: "Present" },
  { mark: "late", text: "Late" },
  { mark: "absent", text: "Absent" },
];

export default function StudentRow({ student, week, mark, onMark }: Props) {
  useDrawn();
  return (
    <li className={mark ? `student ${mark}` : "student"}>
      <span className="roll">{student.roll}</span>
      <span className="name">{student.name}</span>
      <span className="week" role="img" aria-label={`Last five classes: ${week.join(", ")}`}>
        {week.map((day, index) => <i key={index} className={day} />)}
      </span>
      <span className="marks">
        {choices.map((choice) => (
          <button
            key={choice.mark}
            type="button"
            className={choice.mark}
            aria-label={`${student.name}: ${choice.text}`}
            aria-pressed={mark === choice.mark}
            onClick={() => onMark(student.id, choice.mark)}
          >
            {choice.text}
          </button>
        ))}
      </span>
    </li>
  );
}
