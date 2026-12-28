import StayTimes from "./stay-times";

export default function GuestHouse() {
  return (
    <article className="card">
      <h1>Deodar guest house</h1>
      <p className="place">Chakrata, Uttarakhand</p>
      <dl className="facts">
        <dt>Rooms</dt>
        <dd>6, all facing the valley</dd>
        <StayTimes />
        <dt>Nearest bus stand</dt>
        <dd>Chakrata, 2 km</dd>
      </dl>
    </article>
  );
}
