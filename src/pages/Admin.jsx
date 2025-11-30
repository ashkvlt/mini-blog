import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Admin() {
  const dispatch = useDispatch();
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <p>Cette zone est protégée.</p>
      <button onClick={() => dispatch(logout())}>Se déconnecter</button>
    </div>
  );
}
