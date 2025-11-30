import { useParams, Link } from "react-router-dom";

const fakeComments = {
  1: ["Super article !", "Très clair, merci."],
  2: ["J'ai enfin compris les routes dynamiques."],
};

export default function ArticleComments() {
  const { id } = useParams();
  const comments = fakeComments[id] || [];

  return (
    <div>
      <h3>Commentaires pour l'article {id}</h3>
      {comments.length === 0 ? <p>Aucun commentaire pour l'instant.</p> :
        <ul>{comments.map((c, i) => <li key={i}>{c}</li>)}</ul>}
      <Link to={`/articles/${id}`}>Retour à l'article</Link>
    </div>
  );
}
