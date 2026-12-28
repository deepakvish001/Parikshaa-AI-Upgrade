import CornerMenu from "./corner-menu";
import Header from "./header";
import Toolbar from "./toolbar";

export default function Layout({ candidate, seat, onCall, title, menu, children }) {
  return (
    <section className="desk">
      <Header title={candidate ? `${candidate}'s desk` : title}>
        <Toolbar>
          {candidate && <span className="badge">Seat {seat}</span>}
          <CornerMenu>
            {candidate ? (
              <>
                <p>Paper of {candidate}</p>
                <button type="button" onClick={onCall}>Call the invigilator</button>
              </>
            ) : (
              menu
            )}
          </CornerMenu>
        </Toolbar>
      </Header>
      <div className="desk-body">{children}</div>
    </section>
  );
}
