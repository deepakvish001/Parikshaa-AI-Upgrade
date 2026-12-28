const FEE = 25;

// Given. Adds one booking fee for each ticket to all the fares.
export default function Total(props) {
  return (
    <p className="total">
      {props.tickets} tickets, fees included <strong>₹{props.fares + props.tickets * FEE}</strong>
    </p>
  );
}
