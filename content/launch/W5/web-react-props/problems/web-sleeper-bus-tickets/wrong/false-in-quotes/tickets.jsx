import Ticket from "./ticket";
import Total from "./total";

export default function Tickets() {
  return (
    <div className="tickets">
      <Ticket passenger="Meena" berth="L2" fare={450} />
      <Ticket passenger="Farhan" berth="U5" fare={620} blanket />
      <Ticket passenger="Kavya" berth="L7" fare={380} blanket="false" />
      <Ticket passenger="Joseph" berth="U1" fare={540} blanket />
      <Total tickets={4} fares={1990} />
    </div>
  );
}
