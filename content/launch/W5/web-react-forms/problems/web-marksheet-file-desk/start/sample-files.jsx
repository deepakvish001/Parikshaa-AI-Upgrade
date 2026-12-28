import { MB, sizeText } from "./file-size";

const PDF = "application/pdf";
const samples = [
  { name: "marksheet.pdf", type: PDF, size: 240 * 1024 },
  { name: "RESULT.PDF", type: PDF, size: 480 * 1024 },
  { name: "scan.jpg", type: "image/jpeg", size: 2 * MB },
  { name: "all-years.pdf", type: PDF, size: 3 * MB },
  { name: "letter.txt", type: "text/plain", size: 12 * 1024 },
];

// Does what a person's choice in the file window does: the file stands in the field, then the field says "change".
// As in a browser, choosing the file that is in the field already says nothing.
function choose({ name, type, size }) {
  const field = document.querySelector('input[type="file"]');
  const now = field.files[0];
  if (now && now.name === name && now.size === size) return;
  const chosen = new DataTransfer();
  chosen.items.add(new File([new Uint8Array(size)], name, { type }));
  field.files = chosen.files;
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
}

export default function SampleFiles() {
  return (
    <section className="samples" aria-labelledby="samples-title">
      <h2 id="samples-title">Try with a sample file</h2>
      <p>Each button puts a file in the field, as if you had chosen it.</p>
      <ul>
        {samples.map((sample) => (
          <li key={sample.name}>
            <button type="button" aria-label={sample.name} onClick={() => choose(sample)}>
              {sample.name} <span>{sizeText(sample.size)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
