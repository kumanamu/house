import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import data from "./oneroom";
import Home from "./pages/Home/Home";
import Wolse from "./pages/Wolse/Wolse";
import Maemae from "./pages/Maemae/Maemae";
import Jeonse from "./pages/Jeonse/Jeonse";
import About from "./pages/About/About";
import Detail from "./pages/Detail/Detail";
import "./App.css";

function App() {
  const [rooms, setRooms] = useState(data);

  // 허위매물 신고 처리 함수
  const handleReport = (id) => {
    setRooms((prevRooms) =>
      prevRooms.map((room, index) =>
        index === id ? { ...room, isReported: true } : room
      )
    );
    alert("신고가 완료되었습니다.");
  };

  return (
    <BrowserRouter>
      <div className="app-wrapper">
        {/* 네비게이션 */}
        <nav className="navbar">
          <h2 className="logo">🏠 모방</h2>
          <ul>
            <li><Link to="/">홈</Link></li>
            <li><Link to="/maemae">매매</Link></li>
            <li><Link to="/jeonse">전세</Link></li>
            <li><Link to="/wolse">월세</Link></li>
            <li><Link to="/about">회사소개</Link></li>
          </ul>
        </nav>

        {/* 라우팅 */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/maemae" element={<Maemae />} />
            <Route path="/jeonse" element={<Jeonse />} />
            <Route path="/wolse" element={<Wolse rooms={rooms} onReport={handleReport} />} />
            <Route path="/about" element={<About />} />
            <Route path="/detail/:id" element={<Detail rooms={rooms} />} />
            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>© 2025 모방(모두의 부동산) Co. Ltd. All rights reserved.</p>
          <p>주소: 서울특별시 강남구 테헤란로 123 | 전화: 02-1234-5678</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
