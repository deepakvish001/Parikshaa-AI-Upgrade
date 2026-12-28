import { useState } from "react";
import ComplaintCard from "./complaint-card";
import { complaints } from "./complaints";

export default function Board() {
  // One id, not a flag in each card: two cards can never be open together.
  const [openId, setOpenId] = useState(null);
  const [draft, setDraft] = useState("");

  return (
    <div className="board">
      {complaints.map((complaint) => (
        <ComplaintCard
          key={complaint.id}
          complaint={complaint}
          draft={draft}
          setDraft={setDraft}
          open={complaint.id === openId}
          onToggle={() => setOpenId(complaint.id === openId ? null : complaint.id)}
        />
      ))}
    </div>
  );
}
