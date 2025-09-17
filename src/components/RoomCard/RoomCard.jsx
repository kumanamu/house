import { useState } from "react";
import "./RoomCard.css";

function RoomCard({ room, onClick }) {
  const [reported, setReported] = useState(false);

  const handleReport = (e) => {
    e.stopPropagation(); // 상위 클릭 막기
    setReported(true);
    alert("해당 매물이 허위매물로 신고되었습니다.");
  };

  return (
    <div className="room-card" onClick={onClick}>
      <img src={room.image} alt={room.title} />
      <h3>{room.title}</h3>
      <p>{room.price.toLocaleString()} 원</p>

      {reported ? (
        <p className="reported">⚠ 허위매물</p>
      ) : (
        <button
          className="report-btn"
          onClick={handleReport}
        >
          허위매물 신고
        </button>
      )}
    </div>
  );
}

export default RoomCard;
