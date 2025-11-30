import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Bienvenue sur le Mini-Blog</h1>
      <p>Démo pour apprendre React Router et Redux.</p>
      <button onClick={() => navigate("/articles")}>Voir les articles</button>
    </div>
  );
}
