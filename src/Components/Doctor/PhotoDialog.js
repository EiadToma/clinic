"use client";

import { useEffect, useId, useRef } from 'react';

// A native modal keeps keyboard focus inside the map and restores it on close.
export default function PhotoDialog({ title, onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="photo-dialog" aria-labelledby={titleId}
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="photo-dialog-header">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="header-icon" aria-label="Close map" onClick={onClose} autoFocus>
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div className="photo-dialog-content">{children}</div>
    </dialog>
  );
}
