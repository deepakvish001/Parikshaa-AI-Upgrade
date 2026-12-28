import Ticket from "./ticket";
import Total from "./total";

export default function Tickets() {
  return (
    <div className="tickets">
      <Ticket passenger="Meena" berth="L2" fare="450" blanket="false" />
      <Ticket passenger="Farhan" berth="U5" fare={620} blanket />
      {/* Your code: put Meena right, add Kavya and Joseph, and put the total right. */}
      <Total tickets={2} fares="1070" />
    </div>
  );
}
