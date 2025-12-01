export default function CategoryDropdown({ value, onChange, className }) {
  return (
    <select 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className={className} // מקבל את העיצוב מהאבא
      style={{ width: '100%', padding: '12px', cursor: 'pointer' }}
    >
      <option value="all">כל הקטגוריות</option>
      <option value="clothing">ביגוד</option>
      <option value="furniture">ריהוט</option>
      <option value="electronics">חשמל</option>
      <option value="books">ספרים</option>
    </select>
  );
}