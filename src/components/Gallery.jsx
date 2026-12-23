import { useEffect, useState } from 'react';

export default function Gallery({ items }) {
  const [idx, setIdx] = useState(null);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIdx(null);
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx, items.length]);

  return (
    <>
      <div className="gallery">
        {items.map((it, i) => (
          <button key={it.src} className={`gallery__item ${it.tall ? 'is-tall' : ''}`} onClick={() => setIdx(i)} aria-label={`Open photo: ${it.alt}`}>
            <img src={it.src} alt={it.alt} loading="lazy" />
            <span>{it.cap}</span>
          </button>
        ))}
      </div>
      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setIdx(null)}>
          <button className="lightbox__close" aria-label="Close">✕</button>
          <img src={items[idx].src} alt={items[idx].alt} onClick={(e) => e.stopPropagation()} />
          <p>{items[idx].cap}</p>
        </div>
      )}
    </>
  );
}
