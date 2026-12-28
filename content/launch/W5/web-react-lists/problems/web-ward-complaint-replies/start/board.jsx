import ComplaintCard from "./complaint-card";
import { complaints } from "./complaints";

export default function Board() {
  return (
    <div className="board">
      {complaints.map((complaint) => (
        <ComplaintCard key={complaint.id} complaint={complaint} />
      ))}
    </div>
  );
}
