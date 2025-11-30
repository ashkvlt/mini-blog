import { Link, Outlet } from "react-router-dom";
import { articles } from "../data/articles";
import "../App.css";

export default function Articles() {
  return (
    <div className="articles-layout">
      <aside>
        <ul>
          {articles.map(a => (
            <li key={a.id}>
              <Link to={`${a.id}`}>{a.titre}</Link>
            </li>
          ))}
        </ul>
      </aside>
      <section>
        <Outlet />
      </section>
    </div>
  );
}
