import React from 'react';

const STORAGE_KEY = 'kits-remaining';
const DEFAULT_STOCK = 1829;
const MIN_STOCK = 283;

const StockPopup = () => {
  const [stock, setStock] = React.useState(() => {
    if (typeof window === 'undefined') return DEFAULT_STOCK;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const parsed = stored ? parseInt(stored, 10) : NaN;
    if (!Number.isNaN(parsed) && parsed >= MIN_STOCK && parsed <= DEFAULT_STOCK) {
      return parsed;
    }
    return DEFAULT_STOCK;
  });

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(stock));
    } catch {}
  }, [stock]);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    const sync = () => {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? parseInt(stored, 10) : NaN;
      if (!Number.isNaN(parsed)) setStock(parsed);
    };
    const id = setInterval(sync, 3000);
    window.addEventListener('storage', sync);
    return () => {
      clearInterval(id);
      window.removeEventListener('storage', sync);
    };
  }, []);

  React.useEffect(() => {
    if (stock <= MIN_STOCK) return;
    const id = setInterval(() => {
      setStock(prev => {
        if (prev <= MIN_STOCK) return prev;
        const diff = Math.floor(Math.random() * 3) + 1;
        const next = prev - diff;
        const clamped = next < MIN_STOCK ? MIN_STOCK : next;
        try {
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(STORAGE_KEY, String(clamped));
          }
        } catch {}
        return clamped;
      });
    }, 4000);
    return () => clearInterval(id);
  }, [stock]);

  return (
    <div className="fixed bottom-3 left-3 z-40 px-3 py-2 bg-panini-yellow text-black border-2 border-black shadow-hard font-display text-[11px] sm:text-[12px] uppercase">
      restam <span className="font-extrabold text-[13px] sm:text-[14px]">{stock}</span> kits na pré venda
    </div>
  );
};

export default StockPopup;
