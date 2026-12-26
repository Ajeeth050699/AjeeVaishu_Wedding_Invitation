import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export function Lightbox({ items, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const isOpen = index !== null && index >= 0 && index < items.length;
  const item = isOpen ? items[index] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, index, items.length, onChange]);

  const handleBackdrop = (e) => {
    if (e.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-dialog"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdrop}
      aria-label="Gallery photo viewer"
    >
      {item && (
        <div className="lightbox-inner">
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="Close photo viewer"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            className="lightbox-nav prev"
            onClick={() => onChange((index - 1 + items.length) % items.length)}
            aria-label="Previous image"
          >
            <ChevronLeft size={26} />
          </button>

          <figure className="lightbox-figure">
            <div className="lightbox-img-box">
              <img src={item.src} alt={item.title} />
            </div>
            <figcaption>
              <div className="lightbox-meta">
                <span className="lightbox-badge">
                  <Sparkles size={11} /> {item.category}
                </span>
                <span className="lightbox-count">
                  {index + 1} / {items.length}
                </span>
              </div>
              <h4>{item.title}</h4>
              <p>{item.caption}</p>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox-nav next"
            onClick={() => onChange((index + 1) % items.length)}
            aria-label="Next image"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </dialog>
  );
}
