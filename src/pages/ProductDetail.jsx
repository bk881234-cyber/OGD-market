import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, Share2 } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="product-detail-page container">
      {/* Product Top */}
      <div className="product-top">
        {/* Gallery */}
        <div className="product-gallery">
          <div className="main-image bg-light" style={{ backgroundImage: 'url(/detail_main.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <button className="btn-zoom"><Search size={20} /></button>
          </div>
          <div className="thumbnail-list">
            <div className="thumbnail bg-gray active" style={{ backgroundImage: 'url(/detail_main.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="thumbnail bg-light-purple" style={{ backgroundImage: 'url(/detail_main.png)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.9)' }}></div>
            <div className="thumbnail bg-light" style={{ backgroundImage: 'url(/detail_main.png)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.8)' }}></div>
          </div>
        </div>

        {/* Info */}
        <div className="product-info-detail">
          <div className="info-header">
            <span className="badge">홈 데코</span>
            <div className="actions">
              <button><Share2 size={20} /></button>
              <button><Heart size={20} /></button>
            </div>
          </div>

          <h1>장인이 만든 질감 있는 세라믹 화병</h1>
          <div className="rating">
            <span className="stars">★★★★★</span>
            <span className="review-count">(128 리뷰)</span>
          </div>

          <div className="price-area">
            <span className="price-large">$85.00</span>
          </div>

          <p className="description">
            현대적인 미니멀리즘과 전통적인 공예의 완벽한 조화. 이 프리미엄 세라믹 화병은 숙련된 장인의 손길을 거쳐 탄생한 유니크한 질감과 우아한 실루엣을 자랑합니다.
          </p>

          <ul className="features">
            <li>수제작업으로 완성된 고유한 쿠팡 텍스처</li>
            <li>높이 25cm, 지름 12cm의 이상적인 비율</li>
            <li>어떤 공간에도 어울리는 모던한 디자인</li>
          </ul>

          <div className="options">
            <div className="option-group">
              <h4>색상 선택</h4>
              <div className="color-options">
                <button className="color-btn active" style={{backgroundColor: '#f4f5f7'}}></button>
                <button className="color-btn" style={{backgroundColor: '#333'}}></button>
                <button className="color-btn" style={{backgroundColor: '#c49a7a'}}></button>
              </div>
            </div>

            <div className="option-group">
              <h4>수량</h4>
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="number" value={quantity} readOnly />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn-cart">장바구니 담기</button>
            <Link to="/checkout" className="btn-buy">지금 구매하기</Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="related-products">
        <div className="section-header">
          <h2>함께 구매한 상품</h2>
          <Link to="/category" className="view-all">더보기 <Search size={16} /></Link>
        </div>
        
        <div className="product-grid">
          {/* Reusing Product Card Styles */}
          <Link to="/product/2" className="product-card">
            <div className="product-image">
              <div className="image-placeholder bg-gray" style={{ backgroundImage: 'url(/product_towel.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            </div>
            <div className="product-info">
              <h3>내추럴 팜파스 번들</h3>
              <p className="subtitle">데코 소품</p>
              <div className="price-wrap">
                <span className="price">$18.00</span>
              </div>
            </div>
          </Link>

          <Link to="/product/3" className="product-card">
            <div className="product-image">
              <div className="image-placeholder bg-light" style={{ backgroundImage: 'url(/product_chair.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            </div>
            <div className="product-info">
              <h3>지오메트릭 미니 화분</h3>
              <p className="subtitle">화분</p>
              <div className="price-wrap">
                <span className="price">$32.00</span>
              </div>
            </div>
          </Link>

          <Link to="/product/4" className="product-card">
            <div className="product-image">
              <div className="image-placeholder bg-light-purple" style={{ backgroundImage: 'url(/cat_pitcher.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            </div>
            <div className="product-info">
              <h3>모던 브라스 캔들 홀더</h3>
              <p className="subtitle">조명/캔들</p>
              <div className="price-wrap">
                <span className="price">$45.00</span>
              </div>
            </div>
          </Link>

          <Link to="/product/5" className="product-card">
            <div className="product-image">
              <div className="image-placeholder bg-gray-dark" style={{ backgroundImage: 'url(/product_coffee_maker.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            </div>
            <div className="product-info">
              <h3>모던 스테어스 매거진 랙</h3>
              <p className="subtitle">서재</p>
              <div className="price-wrap">
                <span className="price">$55.00</span>
              </div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
