import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    alert("Message envoyé : " + message);
    navigate("/", { replace: true });
  };

  return (
    <div>
      <h1>Contact</h1>
      <form onSubmit={handleSubmit}>
        <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Votre message" />
        <br />
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}
