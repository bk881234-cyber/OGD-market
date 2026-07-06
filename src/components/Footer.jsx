import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-logo">
            <img src="/OGD_bi.png" alt="OGD Logo" style={{ height: '56px', filter: 'grayscale(100%) opacity(0.6)' }} />
          </div>
          <div className="footer-links">
            <div className="link-column">
              <Link to="/about">회사소개</Link>
              <Link to="/support">고객센터</Link>
            </div>
            <div className="link-column">
              <Link to="/terms">이용약관</Link>
              <Link to="/privacy">개인정보처리방침</Link>
            </div>
            <div className="link-column">
              <Link to="/shipping">배송안내</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 OGD (Oh! Get Deal!). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
