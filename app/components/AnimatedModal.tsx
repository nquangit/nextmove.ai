'use client';

import { useState, useEffect, ReactNode } from 'react';

interface AnimatedModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  animationDuration?: number;
}

export function AnimatedModal({ 
  isOpen, 
  onClose, 
  children,
  animationDuration = 200 
}: AnimatedModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      setIsClosing(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose();
    }, animationDuration);
  };

  if (!isVisible) return null;

  return (
    <div 
      className={`modal-overlay ${isClosing ? 'closing' : ''}`} 
      onClick={handleClose}
    >
      <div 
        className={`modal-content ${isClosing ? 'closing' : ''}`} 
        onClick={e => e.stopPropagation()}
      >
        {typeof children === 'function' 
          ? (children as (close: () => void) => ReactNode)(handleClose) 
          : children}
      </div>
    </div>
  );
}
