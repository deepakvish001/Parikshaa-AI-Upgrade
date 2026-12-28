export default function CampForm() {
  // Pasted from the old HTML page. Write it the way JSX wants it.
  return (
    <form class="camp-form">
      <h2>Keep a mat for me</h2>
      <p class="when">Sunday, 6 am to 7 am<br>Bring water and a shawl</p>
      <label for="camper">Your name</label>
      <input id="camper" name="camper" type="text" required>
      <label for="batch">Batch</label>
      <select id="batch" name="batch">
        <option>Beginners</option>
        <option>Regulars</option>
      </select>
      <hr>
      <div class="tick">
        <input id="tea" name="tea" type="checkbox">
        <label for="tea">Ginger tea after class</label>
      </div>
      <button class="keep">Keep my mat</button>
    </form>
  );
}
