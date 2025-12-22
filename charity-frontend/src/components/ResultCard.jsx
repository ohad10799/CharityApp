import { useNavigate } from "react-router-dom";

export default function ResultCard({ item }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/charities/${item.id}`)}
      style={{
        border: "1px solid #ddd",
        padding: "10px",
        marginTop: "10px",
        borderRadius: "6px",
        cursor: "pointer",
        transition: "0.2s"
      }}
    >
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <small>{item.category}</small>
    </div>
  );
}
