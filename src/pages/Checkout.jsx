import React from 'react';
import { Truck, CreditCard, Lock } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  return (
    <div className="checkout-page container">
      <div className="page-header">
        <h1>결제하기</h1>
        <p>안전하고 빠르게 결제를 진행하세요.</p>
      </div>

      <div className="checkout-layout">
        {/* Left Form Area */}
        <div className="checkout-form-area">
          {/* Shipping Info */}
          <section className="form-section">
            <h2><Truck size={20} /> 배송 정보</h2>
            
            <div className="form-grid">
              <div className="form-group">
                <label>이름</label>
                <input type="text" placeholder="홍길동" />
              </div>
              <div className="form-group">
                <label>연락처</label>
                <input type="text" placeholder="010-1234-5678" />
              </div>
            </div>

            <div className="form-group">
              <label>우편번호</label>
              <div className="zipcode-wrap">
                <input type="text" placeholder="12345" className="zipcode-input" />
                <button className="btn-search-address">주소 검색</button>
              </div>
            </div>

            <div className="form-group">
              <label>기본 주소</label>
              <input type="text" placeholder="서울특별시 강남구 테헤란로 123" />
            </div>

            <div className="form-group">
              <label>상세 주소</label>
              <input type="text" placeholder="OGD 빌딩 4층" />
            </div>

            <div className="form-group">
              <label>배송 메모 (선택)</label>
              <select>
                <option>배송 시 요청사항을 선택해주세요</option>
                <option>문 앞에 놓아주세요</option>
                <option>부재 시 경비실에 맡겨주세요</option>
                <option>배송 전 연락바랍니다</option>
              </select>
            </div>
          </section>

          {/* Payment Method */}
          <section className="form-section">
            <h2><CreditCard size={20} /> 결제 수단</h2>
            
            <div className="payment-methods">
              <label className="method-label active">
                <input type="radio" name="payment" defaultChecked />
                <div className="method-content">
                  <span className="radio-custom"></span>
                  <CreditCard size={18} />
                  신용/체크카드
                </div>
              </label>
              <label className="method-label">
                <input type="radio" name="payment" />
                <div className="method-content">
                  <span className="radio-custom"></span>
                  <span>🏦</span>
                  실시간 계좌이체
                </div>
              </label>
              <label className="method-label">
                <input type="radio" name="payment" />
                <div className="method-content">
                  <span className="radio-custom"></span>
                  <span>📱</span>
                  간편 결제
                </div>
              </label>
            </div>

            <div className="card-details bg-light">
              <div className="form-group">
                <label>카드 번호</label>
                <input type="text" placeholder="0000-0000-0000-0000" />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>유효기간 (MM/YY)</label>
                  <input type="text" placeholder="MM/YY" />
                </div>
                <div className="form-group">
                  <label>CVC</label>
                  <input type="text" placeholder="123" />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Summary Area */}
        <aside className="checkout-summary">
          <div className="summary-card">
            <h2>주문 요약</h2>
            
            <div className="summary-item">
              <div className="item-image bg-gray" style={{ backgroundImage: 'url(/detail_main.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
              <div className="item-info">
                <h4>Premium Ceramic Vase</h4>
                <p>Color: Matte Stone | Qty: 1</p>
                <div className="item-price">₩ 89,000</div>
              </div>
            </div>

            <div className="summary-costs">
              <div className="cost-row">
                <span>상품 금액</span>
                <span>₩ 89,000</span>
              </div>
              <div className="cost-row">
                <span>배송비</span>
                <span>₩ 3,000</span>
              </div>
              <div className="cost-row discount">
                <span>할인</span>
                <span>- ₩ 0</span>
              </div>
            </div>

            <div className="summary-total">
              <span>총 결제 금액</span>
              <span className="total-price">₩ 92,000</span>
            </div>

            <button className="btn-checkout">
              결제하기 <Lock size={18} />
            </button>
            <p className="terms-notice">위 주문 내용을 확인하였으며, 결제에 동의합니다.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
