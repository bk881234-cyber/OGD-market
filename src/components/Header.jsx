import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <img src="/OGD_bi.png" alt="OGD Logo" style={{ height: '48px' }} />
        </Link>
        <nav className="gnb">
          <Link to="/category/kitchen">주방</Link>
          <Link to="/category/living">거실</Link>
          <Link to="/category/bathroom">욕실</Link>
          <span className="hot-deal disabled">핫딜</span>
          <Link to="/category/new">신상품</Link>
        </nav>
        <div className="utils">
          <button aria-label="Search"><Search size={20} /></button>
          <button aria-label="Wishlist"><Heart size={20} /></button>
          <button aria-label="Cart"><ShoppingCart size={20} /></button>
          <Link to="/mypage" aria-label="My Page"><User size={20} /></Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
