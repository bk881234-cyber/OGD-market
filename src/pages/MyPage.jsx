import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Heart, Settings, HelpCircle, Truck, ChevronRight } from 'lucide-react';
import './MyPage.css';

const MyPage = () => {
  return (
    <div className="mypage container">
      <div className="page-header">
        <h1>마이 페이지</h1>
      </div>

      <div className="mypage-layout">
        {/* Sidebar */}
        <aside className="mypage-sidebar">
          <nav>
            <Link to="/mypage" className="menu-item active">
              <FileText size={18} /> Order History
            </Link>
            <Link to="/mypage/wishlist" className="menu-item">
              <Heart size={18} /> Wishlist
            </Link>
            <Link to="/mypage/profile" className="menu-item">
              <Settings size={18} /> Edit Profile
            </Link>
            <Link to="/mypage/support" className="menu-item">
              <HelpCircle size={18} /> Customer Support
            </Link>
          </nav>
        </aside>

        {/* Content */}
        <main className="mypage-content">
          {/* Dashboard */}
          <div className="dashboard">
            <div className="profile-card">
              <div className="avatar">
                {/* Placeholder for avatar */}
                <div className="avatar-img" style={{ backgroundImage: 'url(/product_chair.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              </div>
              <div className="profile-info">
                <h2>김지수님, 안녕하세요!</h2>
                <p>jisoo.kim@example.com</p>
                <div className="badges">
                  <span className="badge-vip">VIP 회원</span>
                  <span className="badge-point">포인트: 12,500 P</span>
                </div>
              </div>
            </div>
            <div className="shipping-card">
              <Truck size={32} />
              <p>배송 중인 상품</p>
              <h3>2건</h3>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="recent-orders">
            <div className="section-header">
              <h2>최근 주문 내역</h2>
              <Link to="/mypage/orders" className="view-all">전체보기 <ChevronRight size={16} /></Link>
            </div>

            <div className="order-list">
              {/* Order Item 1 */}
              <div className="order-item">
                <div className="order-image bg-gray-dark" style={{ backgroundImage: 'url(/cat_pitcher.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div className="order-info">
                  <div className="order-meta">
                    주문번호: OGD-20240512-001 | 2024.05.12
                  </div>
                  <h3>프리미엄 무광 드립 포트 외 1건</h3>
                  <div className="price">₩ 89,000</div>
                </div>
                <div className="order-status">
                  <span className="status-badge active">배송중</span>
                  <button className="btn-action outline">배송조회</button>
                </div>
              </div>

              {/* Order Item 2 */}
              <div className="order-item">
                <div className="order-image bg-light" style={{ backgroundImage: 'url(/cat_pan.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div className="order-info">
                  <div className="order-meta">
                    주문번호: OGD-20240428-045 | 2024.04.28
                  </div>
                  <h3>화이트 세라믹 디너 세트 (4인용)</h3>
                  <div className="price">₩ 145,000</div>
                </div>
                <div className="order-status">
                  <span className="status-badge">배송완료</span>
                  <button className="btn-action text">리뷰 작성</button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MyPage;
