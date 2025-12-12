'use client';

import { Github, Globe, Heart } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

export function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span className="footer-logo">♟</span>
          <span className="footer-title">NextMove.AI</span>
        </div>
        
        <div className="footer-credits">
          <Heart size={14} className="heart-icon" />
          <span>Made by</span>
          <a 
            href="https://nquangit.io.vn" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-author"
          >
            nquangit
          </a>
        </div>
        
        <div className="footer-links">
          <a 
            href="https://github.com/nquangit/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a 
            href="https://nquangit.io.vn" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
            title="Website"
          >
            <Globe size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
