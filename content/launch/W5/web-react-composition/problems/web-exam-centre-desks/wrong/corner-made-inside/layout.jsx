import CornerMenu from "./corner-menu";
import Header from "./header";
import Toolbar from "./toolbar";

export default function Layout({ title, badge, menu, children }) {
  const Corner = () => <CornerMenu>{menu}</CornerMenu>;

  return (
    <section className="desk">
      <Header title={title}>
        <Toolbar>
          {badge}
          <Corner />
        </Toolbar>
      </Header>
      <div className="desk-body">{children}</div>
    </section>
  );
}
