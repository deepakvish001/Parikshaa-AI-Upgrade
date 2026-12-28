export default function SlipForm({ text, place, places, onText, onPlace }) {
  return (
    <div className="fields">
      <label htmlFor="message">Message</label>
      <textarea id="message" rows="3" defaultValue={text} onKeyDown={(event) => onText(event.target.value)} />
      <label htmlFor="place">Place</label>
      <select id="place" value={place} onChange={(event) => onPlace(event.target.value)}>
        {places.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </select>
    </div>
  );
}
