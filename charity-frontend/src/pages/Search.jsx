import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CategoryDropdown from '../components/CategoryDropdown';
import ResultsList from '../components/ResultsList';
import FeaturedSection from '../components/FeaturedSection';
import useDebounce from '../hooks/useDebounce'; // <--- ייבוא ה-Hook
import './SearchPage.css'; 

export default function Search() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  
  // יצירת משתנה שמחזיק את הערך המושהה (300ms)
  const debouncedQuery = useDebounce(query, 300); 

  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="search-page-container">
      <nav className="navbar">
        <div className="logo">CharityApp ❤️</div>
        <button onClick={handleLogout} className="logout-btn">יציאה</button>
      </nav>

      <div className="hero-section">
        <h1 className="hero-title">מה תרצה למצוא היום?</h1>
        <div className="search-controls">
          <div style={{ flex: 2 }}>
            {/* ה-Input נשאר מחובר ל-query המיידי כדי שההקלדה תהיה חלקה */}
            <SearchBar value={query} onChange={setQuery} className="search-input-base" />
          </div>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <CategoryDropdown value={category} onChange={setCategory} className="search-input-base" />
          </div>
        </div>
      </div>

      <div className="main-content">
        <div className="section-wrapper">
          <h2 className="section-title">תוצאות חיפוש</h2>
          
          {/* אנחנו שולחים לרשימה את ה-debouncedQuery במקום את ה-query הרגיל */}
          <ResultsList query={debouncedQuery} category={category} />
        </div>

        <div className="section-wrapper">
           <h2 className="section-title">פריטים מומלצים</h2>
           <FeaturedSection />
        </div>
      </div>
    </div>
  );
}