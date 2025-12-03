import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import BorrowModal from "../components/BorrowModal";

export default function CharityDetails() {
  const { id } = useParams();

  const [charity, setCharity] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedItem, setSelectedItem] = useState(null);
  const [showBorrowModal, setShowBorrowModal] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const charityRes = await fetch(`http://localhost:3000/api/charities/${id}`);
        const charityData = await charityRes.json();

        const itemsRes = await fetch(`http://localhost:3000/api/items?charityId=${id}`);
        const itemsData = await itemsRes.json();

        setCharity(charityData);
        setItems(itemsData);
      } catch (err) {
        console.error("Error loading charity:", err);
      }

      setLoading(false);
    };

    loadData();
  }, [id]);

  const openBorrowModal = (item) => {
    setSelectedItem(item);
    setShowBorrowModal(true);
  };

  const markReturned = async (itemId) => {
    try {
      await fetch("http://localhost:3000/api/items/return", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId })
      });

      const updatedItems = items.map((item) =>
        item.id === itemId ? { ...item, isLoaned: false } : item
      );
      setItems(updatedItems);

    } catch (err) {
      console.error("Return error:", err);
    }
  };

  if (loading) return <div style={{ padding: 20 }}>טוען...</div>;
  if (!charity) return <div>לא נמצאו נתונים עבור העמותה.</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{charity.title}</h1>
      <p>{charity.summary}</p>

      <h2 style={{ marginTop: "20px" }}>פריטים</h2>

      {items.length === 0 && <div>אין פריטים להצגה</div>}

      {items.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            borderRadius: "6px",
            marginTop: "10px"
          }}
        >
          <h3>{item.title}</h3>
          <p>{item.summary}</p>

          <span
            style={{
              padding: "5px 10px",
              borderRadius: "6px",
              background: item.isLoaned ? "red" : "green",
              color: "white"
            }}
          >
            {item.isLoaned ? "מושאל" : "זמין"}
          </span>

          <br /><br />

          {!item.isLoaned ? (
            <button
              onClick={() => openBorrowModal(item)}
              style={{
                padding: "8px 12px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              השאל פריט
            </button>
          ) : (
            <button
              onClick={() => markReturned(item.id)}
              style={{
                padding: "8px 12px",
                background: "orange",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              סמן כהוחזר
            </button>
          )}
        </div>
      ))}

      <h2 style={{ marginTop: "30px" }}>יצירת קשר</h2>

      {charity.phone && (
        <a
          href={`https://wa.me/${charity.phone}`}
          style={{
            padding: "12px 18px",
            background: "#25D366",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
            display: "inline-block",
            marginRight: "10px"
          }}
        >
          WhatsApp
        </a>
      )}

      {charity.email && (
        <a
          href={`mailto:${charity.email}`}
          style={{
            padding: "12px 18px",
            background: "#0072C6",
            color: "white",
            borderRadius: "6px",
            textDecoration: "none",
            display: "inline-block"
          }}
        >
          Email
        </a>
      )}

      {showBorrowModal && (
        <BorrowModal
          item={selectedItem}
          onClose={() => setShowBorrowModal(false)}
          onBorrow={(itemId) => {
            const updated = items.map(i =>
              i.id === itemId ? { ...i, isLoaned: true } : i
            );
            setItems(updated);
            setShowBorrowModal(false);
          }}
        />
      )}
    </div>
  );
}
