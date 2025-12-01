import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CategoryDropdown from '../components/CategoryDropdown';
import ResultsList from '../components/ResultsList';
import FeaturedSection from '../components/FeaturedSection';
import './SearchPage.css'; 

export default function Search() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="search-page-container">
      
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">CharityApp ❤️</div>
        <button onClick={handleLogout} className="logout-btn">
          יציאה
        </button>
      </nav>

      {/* Hero / Search Area */}
      <div className="hero-section">
        <h1 className="hero-title">מה תרצה למצוא היום?</h1>
        
        <div className="search-controls">
          {/* שימי לב: אני שולח className לקומפוננטות כדי שיקבלו את העיצוב */}
          <div style={{ flex: 2 }}>
            <SearchBar value={query} onChange={setQuery} className="search-input-base" />
          </div>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <CategoryDropdown value={category} onChange={setCategory} className="search-input-base" />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        
        {/* Results Area */}
        <div className="section-wrapper">
          <h2 className="section-title">תוצאות חיפוש</h2>
          {/* אפשר להוסיף תנאי: אם אין תוצאות והחיפוש ריק, להסתיר את האזור הזה */}
          <ResultsList query={query} category={category} />
        </div>

        {/* Featured / Recommended Area */}
        <div className="section-wrapper">
           <h2 className="section-title">פריטים מומלצים</h2>
           <FeaturedSection />
        </div>

      </div>
    </div>
  );
}