// Validasiya gecikməsi üçün custom hook
import { useState, useEffect } from "react";

// Bu funksiya kənardan bir dəyər (value) və gözləmə müddəti (delay) alır
export default function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // İstifadəçi yazmağı dayandıranda taymeri başladırıq
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Əgər istifadəçi təyin olunan vaxt bitmədən YENİ simvol yazarsa, 
    // köhnə taymeri dərhal ləğv edirik (Sürətli yazma zamanı doğrulamaları ləğv etmək tələbi)
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Hər dəfə input dəyəri dəyişəndə bu effekt yenidən tetiklenir

  return debouncedValue;
}