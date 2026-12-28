export default function EntryForm({ onAdd }) {
  // Your code: write handleAdd and give it to the form.
  return (
    <form className="entry-form">
      <label htmlFor="title">Rangoli name</label>
      <input id="title" name="title" autoComplete="off" />
      <label htmlFor="house">House number</label>
      <input id="house" name="house" autoComplete="off" />
      <button type="submit">Add entry</button>
    </form>
  );
}
