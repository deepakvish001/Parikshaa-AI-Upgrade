export default function EntryForm({ onAdd }) {
  function handleAdd(event) {
    const form = event.currentTarget;
    const { title, house } = form.elements;
    const entry = { title: title.value.trim(), house: house.value.trim() };
    if (!entry.title || !entry.house) return;

    event.preventDefault();
    onAdd(entry);
    form.reset();
    title.focus();
  }

  return (
    <form className="entry-form" onSubmit={handleAdd}>
      <label htmlFor="title">Rangoli name</label>
      <input id="title" name="title" autoComplete="off" />
      <label htmlFor="house">House number</label>
      <input id="house" name="house" autoComplete="off" />
      <button type="submit">Add entry</button>
    </form>
  );
}
