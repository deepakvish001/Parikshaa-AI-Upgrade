import { MB, sizeText } from "./file-size";

export default function MarksheetForm() {
  // Your code: look at the file, say what is wrong with it, take it back out, send it.

  return (
    <form className="desk">
      <label htmlFor="marksheet">Marksheet</label>
      <input id="marksheet" name="marksheet" type="file" accept=".pdf,.jpg,.jpeg" aria-describedby="problem" />
      <div className="picked">
        <p id="picked">No file chosen yet</p>
        <button type="button" className="remove">Remove</button>
      </div>
      <p className="problem" id="problem" role="alert"></p>
      <button className="send">Send the marksheet</button>
      <p className="sent" id="sent" role="status"></p>
    </form>
  );
}
