import { useEffect, useState } from 'react';
import { searchAPI } from '../api/api';
import ResultCard from './ResultCard';
import Spinner from './Spinner'; 

export default function ResultsList({ query, category }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // 1. הוספת State לשגיאה

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null); // מאפסים שגיאות לפני חיפוש חדש
      setItems([]); 
      
      try {
        const results = await searchAPI(query, category);
        setItems(results || []);
      } catch (err) {
        console.error("Error fetching items:", err);
        setError("אירעה שגיאה בטעינת הנתונים. נסה שוב מאוחר יותר."); // 2. שמירת השגיאה
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [query, category]);

  if (loading) return <Spinner />;

  // 3. תצוגת השגיאה למשתמש
  if (error) {
    return <div style={{ color: 'red', textAlign: 'center', marginTop: '20px' }}>⚠️ {error}</div>;
  }

  if (items.length === 0) {
    return <div style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>לא נמצאו תוצאות. נסה לשנות את החיפוש.</div>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
      {items.map(item => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  );
}