export default function VillageSign(props) {
  return (
    <article className="sign">
      <h2 className="name">{props.name}</h2>
      <p className="distance">{props.distance} km</p>
      <p className="height">{props.height} m</p>
      <p className="feet">{Math.round(props.height) * 3.28} ft</p>
    </article>
  );
}
