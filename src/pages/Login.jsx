import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate, useLocation, Navigate } from "react-router-dom";

export default function Login() {
  const isAuth = useSelector(state => state.auth.isAuth);
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/admin";

  if (isAuth) return <Navigate to="/admin" replace />;

  const handleSubmit = e => {
    e.preventDefault();
    dispatch(login({ email, role: "admin" }));
    navigate(from, { replace: true });
  };

  return (
    <div>
      <h1>Connexion</h1>
      {location.state?.from && <p>Vous devez être connecté pour accéder à : {location.state.from}</p>}
      <form onSubmit={handleSubmit}>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}
