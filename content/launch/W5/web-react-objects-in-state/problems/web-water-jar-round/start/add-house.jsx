// Calls onAdd with the text just as it was typed, then empties the field.
export default function AddHouse({ onAdd }) {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    onAdd(form.elements.house.value);
    form.reset();
  }

  return (
    <form className="add" onSubmit={submit}>
      <label htmlFor="house">Name of the house</label>
      <input id="house" name="house" autoComplete="off" />
      <button type="submit">Add house</button>
    </form>
  );
}
