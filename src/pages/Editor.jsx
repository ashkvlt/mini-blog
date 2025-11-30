import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function Editor() {
  const userRole = useSelector(state => state.auth.userRole);
  if (userRole !== "editor" && userRole !== "admin") {
    return <Navigate to="/" replace />;
  }
  return <div><h1>Page Editor</h1><p>Accessible seulement aux editors ou admins.</p></div>;
}
