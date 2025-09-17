import "./Home.css";
import bannerImg from "../../assets/images/company.png"; // 새 배너 이미지

function Home() {
  return (
    <div className="home">
      <div className="home-box">
        <img 
          src={bannerImg} 
          alt="모방 환영 이미지" 
          className="home-img"
        />
        <h1>🏠 모방에 오신 것을 환영합니다!</h1>
        <p>모두의 부동산, 모방이 당신의 새로운 보금자리를 찾아드립니다.</p>
        <button className="home-btn">매물 보러가기</button>
      </div>
    </div>
  );
}

export default Home;
