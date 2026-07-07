import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found container">
      <h1>페이지 준비 중입니다</h1>
      <p>요청하신 페이지를 찾을 수 없거나 아직 준비 중이에요.</p>
      <Link to="/" className="btn btn-primary">홈으로 돌아가기</Link>
    </div>
  );
};

export default NotFound;
