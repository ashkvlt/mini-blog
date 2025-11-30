import { useParams, useNavigate, Link } from "react-router-dom";
import { articles } from "../data/articles";

export default function Article() {
  const { id } = useParams();
  const article = articles.find(a => a.id === Number(id));
  const navigate = useNavigate();

  if (!article) {
    return (
      <div>
        <h2>Article introuvable</h2>
        <button onClick={() => navigate("/articles", { replace: true })}>Retour aux articles</button>
      </div>
    );
  }

  const isLong = article.contenu.length > 40;

  return (
    <div>
      <h2>{article.titre}</h2>
      <p>{isLong ? article.contenu.slice(0, 40) + "..." : article.contenu}</p>
      {isLong && <button onClick={() => alert(article.contenu)}>Lire plus</button>}
      <br />
      <Link to="comments">Voir les commentaires</Link>
    </div>
  );
}
