import { useState, useEffect } from "react";

export default function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // עדכון הערך רק אחרי שהזמן (delay) עבר
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // ביטול הטיימר אם המשתמש הקליד שוב לפני שהזמן עבר
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}