export default function SearchBar({ value, onChange, className }) {
  return (
    <input
      type="text"
      className={className} // מקבל את העיצוב מהאבא
      placeholder="חפש פריטים..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      // סגנון ברירת מחדל למקרה שלא נשלח class
      style={{ width: '100%', padding: '12px', boxSizing: 'border-box' }}
    />
  );
}