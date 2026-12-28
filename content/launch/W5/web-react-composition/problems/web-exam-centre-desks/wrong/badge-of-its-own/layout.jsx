import CornerMenu from "./corner-menu";
import Header from "./header";
import Toolbar from "./toolbar";

export default function Layout({ title, badge, menu, children }) {
  return (
    <section className="desk">
      <Header title={title}>
        <Toolbar>
          {badge ?? <span className="badge">No seat</span>}
          <CornerMenu>{menu}</CornerMenu>
        </Toolbar>
      </Header>
      <div className="desk-body">{children}</div>
    </section>
  );
}
