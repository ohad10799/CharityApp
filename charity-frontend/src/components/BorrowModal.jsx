export default function BorrowModal({ item, onClose, onBorrow }) {
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // קריאה לשרת — סימון "מושאל"
      await fetch("http://localhost:3000/api/items/borrow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: item.id })
      });

      onBorrow(item.id);

    } catch (err) {
      console.error("Borrow error:", err);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          width: "300px"
        }}
      >
        <h2>השאלת פריט</h2>
        <p>פריט: {item.title}</p>

        <form onSubmit={handleSubmit}>
          <button
            type="submit"
            style={{
              padding: "10px",
              background: "green",
              color: "white",
              border: "none",
              borderRadius: "6px",
              width: "100%",
              marginTop: "10px",
              cursor: "pointer"
            }}
          >
            אשר
          </button>

          <button
            type="button"
            onClick={onClose}
            style={{
              padding: "10px",
              background: "#aaa",
              color: "white",
              border: "none",
              borderRadius: "6px",
              width: "100%",
              marginTop: "10px",
              cursor: "pointer"
            }}
          >
            ביטול
          </button>
        </form>
      </div>
    </div>
  );
}
