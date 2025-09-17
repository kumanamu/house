import "./About.css";
import aboutImg from "../../assets/images/about.png";

function About() {
  return (
    <div className="about">
      <h1>회사 소개</h1>
      <p>
        모방(모두의 부동산)은 누구나 믿고 찾을 수 있는 부동산 플랫폼을 목표로 합니다.<br/>
        합리적이고 투명한 정보를 제공하며, 고객님께 가장 적합한 매물을 찾아드립니다.
      </p>
      <img 
        src={aboutImg} 
        alt="모방 사무실" 
        className="about-img"
      />
    </div>
  );
}

export default About;
