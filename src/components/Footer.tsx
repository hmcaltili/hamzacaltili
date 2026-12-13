import { translations } from '../translations';
import type { Lang } from '../translations';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = translations[lang];
  return (
    <footer className="main-footer" id="contact">
      <div className="footer-contact">
        <a href="mailto:hamzaal300@gmail.com" className="footer-contact-btn">hamzaal300@gmail.com</a>
        <a href="tel:+905342773404" className="footer-contact-btn">+90 534 277 34 04</a>
        <a href="https://linkedin.com/in/hamza-çaltılı" target="_blank" rel="noopener noreferrer" className="footer-contact-btn">LinkedIn</a>
      </div>
      <div className="footer-container">
        <div className="footer-logo">Hamza Çaltılı</div>
        
        <div className="footer-marquee">
          <div className="marquee-track">
            {/* Repeated text for continuous scroll */}
            {[...Array(6)].map((_, i) => (
              <div key={i} className="marquee-item">
                {t.footer.role} <span className="marquee-dot">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
