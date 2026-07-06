import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src="/OGD_bi.png" alt="OGD Logo" style={{ height: '48px' }} />
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="gnb desktop-only">
          <Link to="/category/kitchen">주방</Link>
          <Link to="/category/living">거실</Link>
          <Link to="/category/bathroom">욕실</Link>
          <span className="disabled">핫딜</span>
          <Link to="/category/new">신상품</Link>
        </nav>

        {/* Desktop Utilities */}
        <div className="utils desktop-only">
          <button className="btn-icon" aria-label="Search"><Search size={24} /></button>
          <Link to="/mypage" className="btn-icon" aria-label="Wishlist"><Heart size={24} /></Link>
          <Link to="/checkout" className="btn-icon" aria-label="Cart"><ShoppingCart size={24} /></Link>
          <Link to="/mypage" className="btn-icon" aria-label="My Page"><User size={24} /></Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="btn-icon btn-menu mobile-only" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle Menu">
          <Menu size={28} />
        </button>

        {/* Mobile Drawer Overlay */}
        {isMenuOpen && <div className="mobile-overlay" onClick={closeMenu}></div>}

        {/* Mobile Drawer Menu */}
        <div className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}>
          <div className="drawer-header">
            <Link to="/" className="logo" onClick={closeMenu}>
              <img src="/OGD_bi.png" alt="OGD Logo" style={{ height: '40px' }} />
            </Link>
            <button className="btn-icon" onClick={closeMenu} aria-label="Close Menu">
              <X size={28} />
            </button>
          </div>
          
          <div className="drawer-content">
            <nav className="drawer-nav">
              <Link to="/category/kitchen" onClick={closeMenu}>주방</Link>
              <Link to="/category/living" onClick={closeMenu}>거실</Link>
              <Link to="/category/bathroom" onClick={closeMenu}>욕실</Link>
              <span className="disabled">핫딜 (Coming Soon)</span>
              <Link to="/category/new" onClick={closeMenu}>신상품</Link>
            </nav>
            
            <div className="drawer-utils">
              <button className="drawer-util-item">
                <Search size={24} /> <span>검색</span>
              </button>
              <Link to="/mypage" onClick={closeMenu} className="drawer-util-item">
                <Heart size={24} /> <span>좋아요</span>
              </Link>
              <Link to="/checkout" onClick={closeMenu} className="drawer-util-item">
                <ShoppingCart size={24} /> <span>장바구니</span>
              </Link>
              <Link to="/mypage" onClick={closeMenu} className="drawer-util-item">
                <User size={24} /> <span>마이페이지</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
