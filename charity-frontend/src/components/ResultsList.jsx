import { useEffect, useState } from 'react';
import { searchAPI } from '../api/api';
import Spinner from './Spinner';
import ResultCard from './ResultCard';

export default function ResultsList({ query, category }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    searchAPI(query, category)
      .then(setResults)
      .finally(() => setLoading(false));
  }, [query, category]);

  if (loading) return <Spinner />;

  if (results.length === 0)
    return <h3>לא נמצאו תוצאות</h3>;

  return (
    <div>
      {results.map(item => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  );
}
