export default function ResultCard({ item }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "10px",
      marginTop: "10px",
      borderRadius: "6px"
    }}>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <small>{item.category}</small>
    </div>
  );
}
