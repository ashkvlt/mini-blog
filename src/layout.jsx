import { NavLink, Outlet } from "react-router-dom";
import "./App.css";

export default function Layout() {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>Accueil</NavLink>
        <NavLink to="/articles" className={({ isActive }) => isActive ? "active" : ""}>Articles</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>À propos</NavLink>
        <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>Contact</NavLink>
        <NavLink to="/admin" className={({ isActive }) => isActive ? "active" : ""}>Admin</NavLink>
        <NavLink to="/help" className={({ isActive }) => isActive ? "active" : ""}>Help</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}
