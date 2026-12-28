import CornerMenu from "./corner-menu";
import Header from "./header";
import Toolbar from "./toolbar";

export default function Layout({ title, badge, menu, onCall, children }) {
  return (
    <section className="desk">
      <Header title={title}>
        <Toolbar>
          {badge}
          <CornerMenu onCall={onCall}>{menu}</CornerMenu>
        </Toolbar>
      </Header>
      <div className="desk-body">{children}</div>
    </section>
  );
}
