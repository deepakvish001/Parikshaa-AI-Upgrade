const FEE = 25;

// Given. Adds the booking fee to the fare. The mark is there only when `blanket` is true.
export default function Ticket(props) {
  return (
    <article className="ticket">
      <div className="who">
        <h2>{props.passenger}</h2>
        <p className="berth">Berth {props.berth}</p>
        {props.blanket ? <p className="mark">Blanket</p> : null}
      </div>
      <div className="money">
        <p>To pay</p>
        <strong className="pay">₹{props.fare + FEE}</strong>
      </div>
    </article>
  );
}
