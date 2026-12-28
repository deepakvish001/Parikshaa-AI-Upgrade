export default function CampForm() {
  return (
    <form className="camp-form">
      <h2>Keep a mat for me</h2>
      <p className="when">Sunday, 6 am to 7 am<br />Bring water and a shawl</p>
      <label htmlfor="camper">Your name</label>
      <input id="camper" name="camper" type="text" required />
      <label htmlfor="batch">Batch</label>
      <select id="batch" name="batch">
        <option>Beginners</option>
        <option>Regulars</option>
      </select>
      <hr />
      <div className="tick">
        <input id="tea" name="tea" type="checkbox" />
        <label htmlfor="tea">Ginger tea after class</label>
      </div>
      <button className="keep">Keep my mat</button>
    </form>
  );
}
