export default function EntryForm({ onAdd }) {
  function handleAdd(event) {
    event.preventDefault();
    const form = event.currentTarget.form;
    const { title, house } = form.elements;
    const entry = { title: title.value.trim(), house: house.value.trim() };
    if (!entry.title || !entry.house) return;

    onAdd(entry);
    form.reset();
    title.focus();
  }

  return (
    <form className="entry-form">
      <label htmlFor="title">Rangoli name</label>
      <input id="title" name="title" autoComplete="off" />
      <label htmlFor="house">House number</label>
      <input id="house" name="house" autoComplete="off" />
      <button type="button" onClick={handleAdd}>Add entry</button>
    </form>
  );
}
