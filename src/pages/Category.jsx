import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, Check } from 'lucide-react';
import './Category.css';

const CATEGORY_DATA = {
  kitchen: {
    title: '주방 필수품',
    description: '당신의 요리를 완성할 프리미엄 셀렉션.',
    filters: ['팬/냄비', '식기류', '조리도구'],
    products: [
      { id: 1, name: '헤리티지 무쇠 팬', desc: '프리미엄 10인치 주물', price: '145,000', img: 'cat_pan.png', badge: {text: '베스트셀러', type: 'dark'} },
      { id: 2, name: '무광 세라믹 피처', desc: '모던 다이닝 에센셜', price: '68,000', img: 'cat_pitcher.png', badge: {text: '신상품', type: 'light'} },
      { id: 3, name: '프로 시리즈 셰프 나이프', desc: '고탄소강 8인치', price: '112,000', img: 'cat_knife.png' },
      { id: 4, name: '프리미엄 글라스 세트', desc: '4피스, 내열 유리', price: '45,000', img: 'banner_vases.png' },
      { id: 5, name: '솔리드 월넛 도마', desc: '핸드메이드 마감', price: '89,000', img: 'product_towel.png' },
      { id: 6, name: '스테인리스 믹싱볼 세트', desc: '3종, 미끄럼 방지', price: '52,000', img: 'product_coffee_maker.png' },
    ]
  },
  living: {
    title: '거실의 품격',
    description: '편안함과 아름다움이 공존하는 거실 인테리어.',
    filters: ['가구', '조명', '러그/카펫'],
    products: [
      { id: 7, name: '모던 화이트 패브릭 소파', desc: '3인용 모듈형 소파', price: '850,000', img: 'cat_sofa.png', badge: {text: 'MD추천', type: 'dark'} },
      { id: 8, name: '시그니처 라운지 체어', desc: '거실의 편안한 오브제', price: '289,000', img: 'product_chair.png' },
      { id: 9, name: '소프트 베이지 러그', desc: '140x200 먼지 없는 러그', price: '75,000', img: 'cat_rug.png', badge: {text: '신상품', type: 'light'} },
      { id: 10, name: '장인이 만든 세라믹 화병', desc: '오브제 겸 화병', price: '85,000', img: 'detail_main.png' },
    ]
  },
  bathroom: {
    title: '욕실의 휴식',
    description: '호텔 같은 청결함과 편안함을 선사하는 욕실 용품.',
    filters: ['수건/가운', '디스펜서', '욕실소품'],
    products: [
      { id: 11, name: '호텔 코튼 타월 세트', desc: '40수 프리미엄 면 100%', price: '34,000', img: 'product_towel.png', badge: {text: '베스트셀러', type: 'dark'} },
      { id: 12, name: '매트 세라믹 디스펜서', desc: '샴푸/바디워시 세트', price: '42,000', img: 'cat_dispenser.png' },
      { id: 13, name: '플러시 욕실 매트', desc: '미끄럼 방지, 뛰어난 흡수력', price: '22,000', img: 'cat_bathmat.png', badge: {text: '할인중', type: 'light'} },
    ]
  },
  new: {
    title: '신상품 모아보기',
    description: 'OGD 마켓에 새롭게 입고된 트렌디한 상품들입니다.',
    filters: ['주방', '거실', '욕실'],
    products: [
      { id: 2, name: '무광 세라믹 피처', desc: '모던 다이닝 에센셜', price: '68,000', img: 'cat_pitcher.png', badge: {text: 'NEW', type: 'dark'} },
      { id: 9, name: '소프트 베이지 러그', desc: '140x200 먼지 없는 러그', price: '75,000', img: 'cat_rug.png', badge: {text: 'NEW', type: 'dark'} },
      { id: 12, name: '매트 세라믹 디스펜서', desc: '샴푸/바디워시 세트', price: '42,000', img: 'cat_dispenser.png', badge: {text: 'NEW', type: 'dark'} },
    ]
  }
};

const Category = () => {
  const { id } = useParams();
  const categoryKey = id && CATEGORY_DATA[id] ? id : 'kitchen';
  const data = CATEGORY_DATA[categoryKey];

  return (
    <div className="category-page container">
      <div className="category-header">
        <h1>{data.title}</h1>
        <p>{data.description}</p>
      </div>

      <div className="category-layout">
        {/* Sidebar Filters */}
        <aside className="sidebar">
          <div className="filter-group">
            <h3>카테고리</h3>
            {data.filters.map((filter, index) => (
              <label key={index} className="checkbox-label">
                <input type="checkbox" defaultChecked={index === 0} />
                <span className="checkbox-custom"><Check size={14} /></span>
                {filter}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h3>가격</h3>
            <div className="price-inputs">
              <input type="number" placeholder="최소" />
              <span>-</span>
              <input type="number" placeholder="최대" />
            </div>
            <button className="btn-apply-filter">적용</button>
          </div>

          <div className="filter-group">
            <h3>소재</h3>
            <div className="tags">
              <button className="tag active">전체보기</button>
              <button className="tag">세라믹</button>
              <button className="tag">패브릭</button>
              <button className="tag">스테인리스</button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="content-header">
            <div className="sort-dropdown">
              <button>추천순 <ChevronDown size={16} /></button>
            </div>
          </div>

          <div className="product-grid-3">
            {data.products.map(product => (
              <Link to={`/product/${product.id}`} className="product-card" key={product.id}>
                <div className="product-image">
                  <div className="image-placeholder bg-light" style={{ backgroundImage: `url(/${product.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                  {product.badge && (
                    <div className="badges">
                      <span className={`badge-category ${product.badge.type}`}>{product.badge.text}</span>
                    </div>
                  )}
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="subtitle">{product.desc}</p>
                  <div className="price-wrap">
                    <span className="price">₩ {product.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Category;
