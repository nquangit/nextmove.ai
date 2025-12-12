'use client';

import { useState } from 'react';

interface ConfirmModalProps {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  variant?: 'danger' | 'warning' | 'default';
}

export function ConfirmModal({
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  variant = 'default',
}: ConfirmModalProps) {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = (callback: () => void) => {
    setIsClosing(true);
    setTimeout(() => {
      callback();
    }, 200);
  };

  return (
    <div 
      className={`modal-overlay ${isClosing ? 'closing' : ''}`} 
      onClick={() => handleClose(onCancel)}
    >
      <div 
        className={`modal-content confirm-modal ${isClosing ? 'closing' : ''}`} 
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={() => handleClose(onCancel)}>✕</button>
        </div>
        
        <div className="modal-body">
          <p className="confirm-message">{message}</p>
        </div>
        
        <div className="modal-footer">
          <button className="btn-secondary" onClick={() => handleClose(onCancel)}>
            {cancelText}
          </button>
          <button 
            className={`btn-${variant === 'danger' ? 'danger' : 'primary'}`}
            onClick={() => handleClose(onConfirm)}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
