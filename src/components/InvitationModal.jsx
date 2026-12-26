import React, { useEffect, useRef } from 'react';
import { X, Download, Share2 } from 'lucide-react';
import { ASSETS, COUPLE, downloadInvitationCard } from '../data/weddingData';

export function InvitationModal({ open, onClose, onShare }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="invite-modal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label="Official wedding invitation card preview"
    >
      <div className="invite-modal-inner">
        <button
          type="button"
          className="invite-modal-close"
          onClick={onClose}
          aria-label="Close invitation card preview"
        >
          <X size={20} />
        </button>

        <div className="invite-modal-img-wrap">
          <img
            src={ASSETS.invitationCard}
            alt={`Official Wedding Invitation Card — ${COUPLE.groom} and ${COUPLE.bride}`}
          />
        </div>

        <div className="invite-modal-actions">
          <button type="button" className="gold-button" onClick={downloadInvitationCard}>
            <Download size={15} /> Download Official Card
          </button>
          <button type="button" className="outline-button" onClick={onShare}>
            <Share2 size={15} /> Share Invitation
          </button>
        </div>
      </div>
    </dialog>
  );
}
