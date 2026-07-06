import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Banner */}
      <section className="hero container">
        <div className="hero-inner">
          <div className="hero-image-placeholder" style={{ backgroundImage: 'url(/banner_vases.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            {/* Using a stylized div as placeholder for the vases image */}
            <div className="hero-image-badge">⭐ New Arrival</div>
          </div>
          <div className="hero-content">
            <h1>매일이 특별해지는<br/><span>프리미엄 생활용품</span></h1>
            <p>OGD의 감각적인 큐레이션으로 당신의 공간을 채워보세요. 높은 품질과 세련된 디자인으로 완성하는 나만의 라이프스타일.</p>
            <div className="hero-buttons">
              <Link to="/category" className="btn btn-primary">지금 쇼핑하기</Link>
              <Link to="/category/hot-deal" className="btn btn-outline">기획전 보기</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Best Deals */}
      <section className="best-deals-wrapper">
        <div className="best-deals container">
          <div className="section-header">
          <div>
            <h2>오늘의 베스트 딜</h2>
            <p>한정 수량, 특별한 가격으로 만나보세요.</p>
          </div>
          <Link to="/category/hot-deal" className="view-all">전체보기 <ArrowRight size={16} /></Link>
        </div>
        
        <div className="product-grid">
          {/* Item 1 */}
          <Link to="/product/1" className="product-card">
            <div className="product-image">
              <div className="image-placeholder bg-gray" style={{ backgroundImage: 'url(/product_coffee_maker.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="badges">
                <span className="badge-category dark">주방</span>
                <span className="badge-discount">30%</span>
              </div>
            </div>
            <div className="product-info">
              <h3>에센셜 드립 커피 메이커</h3>
              <p className="subtitle">완벽한 아침을 위한 선택</p>
              <div className="price-wrap">
                <span className="price">129,000원</span>
                <span className="original-price">185,000원</span>
              </div>
            </div>
          </Link>
          
          {/* Item 2 */}
          <Link to="/product/2" className="product-card">
            <div className="product-image">
              <div className="image-placeholder bg-light" style={{ backgroundImage: 'url(/product_towel.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="badges">
                <span className="badge-category light">욕실</span>
              </div>
            </div>
            <div className="product-info">
              <h3>호텔 코튼 타월 세트</h3>
              <p className="subtitle">40수 프리미엄 면 100%</p>
              <div className="price-wrap">
                <span className="price">34,000원</span>
                <span className="original-price">45,000원</span>
              </div>
            </div>
          </Link>
          
          {/* Item 3 */}
          <Link to="/product/3" className="product-card">
            <div className="product-image">
              <div className="image-placeholder bg-light-purple" style={{ backgroundImage: 'url(/product_chair.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="badges">
                <span className="badge-category light">거실</span>
              </div>
            </div>
            <div className="product-info">
              <h3>시그니처 라운지 체어</h3>
              <p className="subtitle">거실의 편안한 오브제</p>
              <div className="price-wrap">
                <span className="price">289,000원</span>
              </div>
            </div>
          </Link>

          {/* Item 4 */}
          <Link to="/product/4" className="product-card">
            <div className="product-image">
              <div className="image-placeholder bg-gray-dark" style={{ backgroundImage: 'url(/category_kitchen.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="badges">
                <span className="badge-category dark">주방</span>
              </div>
            </div>
            <div className="product-info">
              <h3>스테인리스 믹싱볼 세트</h3>
              <p className="subtitle">3종, 미끄럼 방지</p>
              <div className="price-wrap">
                <span className="price">52,000원</span>
              </div>
            </div>
          </Link>
        </div>
        </div>
      </section>

      {/* Category Shopping */}
      <section className="category-shopping-wrapper">
        <div className="category-shopping container">
          <h2 className="section-title-center">카테고리별 쇼핑</h2>
        <div className="category-grid">
          <Link to="/category/kitchen" className="category-card">
            <div className="category-image bg-kitchen" style={{ backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%), url(/category_kitchen.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="category-info">
              <h3>주방</h3>
              <p>실용성과 디자인의 조화</p>
            </div>
          </Link>
          <Link to="/category/living" className="category-card">
            <div className="category-image bg-living" style={{ backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%), url(/category_living.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="category-info">
              <h3>거실</h3>
              <p>편안함이 머무는 공간</p>
            </div>
          </Link>
          <Link to="/category/bathroom" className="category-card">
            <div className="category-image bg-bathroom" style={{ backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%), url(/category_bathroom.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="category-info">
              <h3>욕실</h3>
              <p>청결하고 산뜻한 시작</p>
            </div>
          </Link>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
