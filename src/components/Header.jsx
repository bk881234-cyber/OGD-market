import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <img src="/OGD_bi.png" alt="OGD Logo" style={{ height: '48px' }} />
        </Link>
        <nav className={`gnb ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/category/kitchen">주방</Link>
          <Link to="/category/living">거실</Link>
          <Link to="/category/bathroom">욕실</Link>
          <span className="hot-deal disabled">핫딜</span>
          <Link to="/category/new">신상품</Link>
        </nav>
        <div className="utils">
          <button className="btn-icon"><Search size={24} /></button>
          <Link to="/mypage" className="btn-icon"><Heart size={24} /></Link>
          <Link to="/checkout" className="btn-icon"><ShoppingCart size={24} /></Link>
          <Link to="/mypage" className="btn-icon"><User size={24} /></Link>
          <button className="btn-icon btn-menu" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
