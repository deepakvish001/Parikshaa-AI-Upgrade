export default function SlipForm({ text, place, places, onText, onPlace }) {
  // Your code: both fields show what the page has, and tell the page about each change.
  return (
    <div className="fields">
      <label htmlFor="message">Message</label>
      <textarea id="message" rows="3" />
      <label htmlFor="place">Place</label>
      <select id="place">
        {places.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </div>
  );
}
