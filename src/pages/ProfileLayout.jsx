import { NavLink, Outlet } from "react-router-dom";

export default function ProfileLayout() {
  return (
    <div style={{ display: "flex" }}>
      <aside style={{ marginRight: "20px" }}>
        <NavLink to="info">Infos</NavLink><br />
        <NavLink to="posts">Posts</NavLink>
      </aside>
      <section>
        <Outlet />
      </section>
    </div>
  );
}
