import { useRef, useState } from "react";
import { MB, sizeText } from "./file-size";

function problemOf(file) {
  if (file.type !== "application/pdf" && file.type !== "image/jpeg") return "Choose a PDF or a JPG file";
  if (file.size > 2 * MB) return "The file is larger than 2 MB";
  return "";
}

const empty = { file: null, problem: "", sent: "" };

export default function MarksheetForm() {
  const [desk, setDesk] = useState(empty);
  const field = useRef(null);

  // Empties the field itself as well: only then can the same file be chosen again.
  function clear(message) {
    field.current.value = "";
    setDesk({ ...empty, ...message });
  }

  function choose(event) {
    const file = event.target.files[0];
    const problem = file ? problemOf(file) : "";
    if (!file || problem) {
      event.target.value = "";
      setDesk({ ...desk, problem, sent: "" });
    }
    else setDesk({ ...empty, file });
  }

  function remove() {
    clear();
    field.current.focus();
  }

  function send(event) {
    event.preventDefault();
    if (desk.file) clear({ sent: `Sent: ${desk.file.name}` });
    else clear({ problem: "Choose your marksheet first" });
  }

  return (
    <form className="desk" onSubmit={send}>
      <label htmlFor="marksheet">Marksheet</label>
      <input id="marksheet" name="marksheet" type="file" accept=".pdf,.jpg,.jpeg" aria-describedby="problem" ref={field} onChange={choose} />
      <div className="picked">
        <p id="picked">{desk.file ? `${desk.file.name}, ${sizeText(desk.file.size)}` : "No file chosen yet"}</p>
        {desk.file && <button type="button" className="remove" onClick={remove}>Remove</button>}
      </div>
      <p className="problem" id="problem" role="alert">{desk.problem}</p>
      <button className="send">Send the marksheet</button>
      <p className="sent" id="sent" role="status">{desk.sent}</p>
    </form>
  );
}
