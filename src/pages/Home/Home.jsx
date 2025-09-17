import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      {/* 메인 배너 */}
      <div className="banner">
        <img src="src/assets/images/banner.png" alt="메인 배너" />
        <div className="banner-text">
          <h2>🏠 모방에 오신 것을 환영합니다!</h2>
          <p>모두의 방, 모방이 보여드립니다!</p>
        </div>
      </div>

      {/* 카테고리 */}
      <div className="categories">
        <Link to="/maemae" className="category">
          <img src="src/assets/images/maemae.png" alt="매매" />
          <p>매매</p>
        </Link>
        <Link to="/jeonse" className="category">
          <img src="src/assets/images/jeonse.png" alt="전세" />
          <p>전세</p>
        </Link>
        <Link to="/wolse" className="category">
          <img src="src/assets/images/wolse.png" alt="월세" />
          <p>월세</p>
        </Link>
      </div>

      {/* 추천 매물 */}
      <h3 className="section-title">추천 매물</h3>
      <div className="thumb-list">
        <div className="thumb-card">
          <img src="src/assets/images/thumb1.png" alt="추천1" />
          <p>금천구 가산동<br/>입룸<br/>1,500만 / 75</p>
        </div>
        <div className="thumb-card">
          <img src="src/assets/images/thumb2.png" alt="추천2" />
          <p>마포구 아현동<br/>아파트<br/>2억 5,500</p>
        </div>
        <div className="thumb-card">
          <img src="src/assets/images/thumb3.png" alt="추천3" />
          <p>강남구 역삼동<br/>아파트<br/>4억 2,000</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
